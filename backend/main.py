import os
import re
import threading
import time
from collections import deque
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from functools import lru_cache
from pathlib import Path
from urllib.parse import quote

from fastapi import APIRouter, FastAPI, HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import FileResponse, JSONResponse, Response
from pydantic import BaseModel, ConfigDict, StrictBool, StrictStr, field_validator
from dotenv import load_dotenv
from sqlalchemy import Boolean, CheckConstraint, Column, MetaData, String, Table, create_engine, insert, select
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from sqlalchemy.engine import URL, make_url

BACKEND_DIR = Path(__file__).resolve().parent
load_dotenv(BACKEND_DIR / ".env")


def resolve_static_dir() -> Path:
    configured = os.environ.get("STATIC_DIR")
    if configured:
        return Path(configured).resolve()
    bundled = BACKEND_DIR / "public"
    if bundled.is_dir():
        return bundled
    return BACKEND_DIR.parent / "frontend" / "dist"


DIST_DIR = resolve_static_dir()
MESSAGE = "Your subscription has been received."

metadata = MetaData()
subscribers = Table(
    "blog_subscribers", metadata,
    Column("email", String(254), primary_key=True),
    Column("consent", Boolean, nullable=False),
    Column("consented_at", String(40), nullable=False),
    CheckConstraint("consent = 1", name="ck_blog_subscribers_consent"),
)


def build_connect_args(database_url: str) -> dict:
    parsed_url = make_url(database_url)
    if parsed_url.get_backend_name() != "mysql":
        return {}
    options = dict(parsed_url.query)
    tls_disabled = options.pop("ssl_disabled", "false").lower() == "true"
    options.pop("ssl_required", None)
    arguments = {"connect_timeout": 10, **options}
    if tls_disabled:
        arguments["ssl_disabled"] = True
    else:
        arguments["ssl"] = {"check_hostname": True}
        ssl_ca = os.environ.get("DATABASE_SSL_CA")
        if ssl_ca:
            arguments["ssl_ca"] = str(Path(ssl_ca).resolve())
    return arguments


@lru_cache(maxsize=1)
def get_engine():
    load_dotenv(BACKEND_DIR / ".env")
    database_url = os.environ.get("DATABASE_URL")
    if not database_url:
        raise RuntimeError("DATABASE_URL is not configured")
    return create_engine(
        database_url,
        connect_args=build_connect_args(database_url),
        pool_pre_ping=True,
        pool_recycle=1800,
        hide_parameters=True,
    )


# Deliberately accepts a conservative ASCII subset of mailbox syntax.
LOCAL_PART = re.compile(r"[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*\Z")
DOMAIN_LABEL = re.compile(r"[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\Z")


class Subscription(BaseModel):
    model_config = ConfigDict(extra="forbid")
    email: StrictStr
    consent: StrictBool
    website: StrictStr | None = None

    @field_validator("email")
    @classmethod
    def validate_email(cls, value: str) -> str:
        if len(value) > 254 or value.count("@") != 1:
            raise ValueError("E-mail inválido")
        local, domain = value.split("@")
        labels = domain.split(".")
        if (len(local) > 64 or not LOCAL_PART.fullmatch(local)
                or len(domain) > 253 or len(labels) < 2
                or any(not DOMAIN_LABEL.fullmatch(label) for label in labels)):
            raise ValueError("E-mail inválido")
        return f"{local.lower()}@{domain.lower()}"

    @field_validator("consent")
    @classmethod
    def validate_consent(cls, value: bool) -> bool:
        if value is not True:
            raise ValueError("Consentimento necessário")
        return value


    @field_validator("website")
    @classmethod
    def reject_honeypot(cls, value: str | None) -> str | None:
        if value:
            raise ValueError("Invalid input")
        return value


@asynccontextmanager
async def lifespan(_app: FastAPI):
    yield
    if get_engine.cache_info().currsize:
        get_engine().dispose()


app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None, lifespan=lifespan)
# Passenger at public_html/api strips the /api prefix, so the same router is
# registered with and without it.
api = APIRouter()
request_times: deque[float] = deque()
request_lock = threading.Lock()


def first_subscription_allowed() -> bool:
    now = time.monotonic()
    with request_lock:
        while request_times and now - request_times[0] > 60:
            request_times.popleft()
        if len(request_times) >= 5:
            return False
        request_times.append(now)
        return True


@app.exception_handler(RequestValidationError)
async def validation_error(_request: Request, _exc: RequestValidationError):
    # Pydantic's default error response can echo submitted personal data.
    return JSONResponse(status_code=422, content={"detail": "Invalid input."})


@api.get("/health")
def health():
    return {"status": "ok"}


@api.post("/subscribe")
def subscribe(subscription: Subscription):
    if not first_subscription_allowed():
        raise HTTPException(status_code=429, detail="Too many requests")
    engine = None
    try:
        engine = get_engine()
        with engine.begin() as connection:
            connection.execute(insert(subscribers).values(
                email=subscription.email,
                consent=True,
                consented_at=datetime.now(timezone.utc).isoformat(),
            ))
    except IntegrityError:
        try:
            with engine.connect() as connection:
                existing = connection.execute(
                    select(subscribers.c.email).where(subscribers.c.email == subscription.email)
                ).first()
        except SQLAlchemyError:
            raise HTTPException(status_code=503, detail="Subscription service unavailable") from None
        if existing is None:
            raise HTTPException(status_code=503, detail="Subscription service unavailable") from None
    except (SQLAlchemyError, RuntimeError):
        raise HTTPException(status_code=503, detail="Subscription service unavailable") from None
    return {"message": MESSAGE}


def safe_static_file(path: str) -> Path | None:
    # Reject dangerous paths even when encodings or Windows separators are used.
    if not path or path.startswith("/") or "%" in path or "\\" in path or "\x00" in path:
        return None
    if any(part in {".", ".."} or part.startswith(".") or ":" in part for part in path.split("/")):
        return None
    root = DIST_DIR.resolve()
    candidate = (root / path).resolve()
    if not candidate.is_relative_to(root):
        return None
    return candidate


def guess_media_type(path: Path) -> str:
    return FileResponse(path).media_type or "application/octet-stream"


@app.get("/robots.txt", include_in_schema=False)
def robots():
    return Response("User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: https://andersondom.com/sitemap.xml\n", media_type="text/plain")


ARTICLE_PATHS = {
    "sistema-lento",
    "integracao-de-sistemas",
    "sistema-sob-medida",
}


@app.get("/sitemap.xml", include_in_schema=False)
def sitemap():
    pages = [
        ("/", "weekly", "1.0"),
        ("/diagnostico", "weekly", "0.95"),
        ("/sobre", "monthly", "0.8"),
        ("/contato", "monthly", "0.85"),
        ("/blog", "weekly", "0.75"),
        ("/privacidade", "yearly", "0.3"),
    ] + [(f"/blog/{slug}", "monthly", "0.7") for slug in sorted(ARTICLE_PATHS)]
    xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    xml += "".join(
        f"<url><loc>https://andersondom.com{quote(path, safe='/')}</loc><changefreq>{freq}</changefreq><priority>{priority}</priority></url>\n"
        for path, freq, priority in pages
    )
    xml += "</urlset>"
    return Response(xml, media_type="application/xml")


@api.get("/content")
def content():
    return {"posts": sorted(ARTICLE_PATHS), "updatedAt": "2026-11-25"}


app.include_router(api, prefix="/api")
app.include_router(api)


@app.api_route("/{path:path}", methods=["GET", "HEAD"])
def frontend(path: str, request: Request):
    if not path:
        path = "index.html"
    first = path.split("/", 1)[0].lower()
    if first in {"api", "data"}:
        raise HTTPException(status_code=404, detail="Not found")
    candidate = safe_static_file(path)
    if candidate is not None and candidate.is_dir():
        candidate = safe_static_file(f"{path.rstrip('/')}/index.html")
    if request.method == "HEAD":
        if candidate is None or not candidate.is_file() or candidate.suffix not in {".html", ".js", ".css", ".svg", ".jpg", ".jpeg", ".png", ".woff2", ".ico", ".txt", ".xml", ".webmanifest"}:
            raise HTTPException(status_code=404, detail="Not found")
        return Response(status_code=200, media_type=guess_media_type(candidate))
    if candidate is None:
        raise HTTPException(status_code=404, detail="Not found")
    if candidate.is_file():
        return FileResponse(candidate, status_code=404 if path == "404.html" else 200)
    if candidate.suffix:
        raise HTTPException(status_code=404, detail="Not found")
    index = safe_static_file("404.html")
    if index is not None and index.is_file():
        return FileResponse(index, status_code=404)
    raise HTTPException(status_code=404, detail="Not found")
