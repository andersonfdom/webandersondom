import asyncio
import io
import json
import os
import tempfile
import unittest
from contextlib import redirect_stdout

from sqlalchemy import create_engine, inspect, select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.pool import StaticPool
from pathlib import Path
from unittest.mock import patch

import init_db
import main


async def request(method, path, body=None):
    data = b"" if body is None else json.dumps(body).encode()
    headers = [(b"host", b"testserver")]
    if body is not None:
        headers.append((b"content-type", b"application/json"))
    scope = {
        "type": "http", "asgi": {"version": "3.0"}, "http_version": "1.1",
        "method": method, "scheme": "http", "path": path,
        "raw_path": path.encode(), "query_string": b"", "headers": headers,
        "client": ("127.0.0.1", 1234), "server": ("testserver", 80),
    }
    sent = []
    received = False

    async def receive():
        nonlocal received
        if not received:
            received = True
            return {"type": "http.request", "body": data, "more_body": False}
        await asyncio.Event().wait()

    async def send(message):
        sent.append(message)

    await main.app(scope, receive, send)
    start = next(item for item in sent if item["type"] == "http.response.start")
    content = b"".join(item.get("body", b"") for item in sent if item["type"] == "http.response.body")
    return start["status"], content


class BackendTests(unittest.TestCase):
    def setUp(self):
        self.temporary = tempfile.TemporaryDirectory(dir=main.BACKEND_DIR)
        self.root = Path(self.temporary.name)
        self.engine = create_engine(
            "sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool
        )
        main.metadata.create_all(self.engine)
        self.engine_patch = patch.object(main, "get_engine", return_value=self.engine)
        self.engine_patch.start()
        self.dist = self.root / "dist"
        self.dist.mkdir()
        (self.dist / "index.html").write_text("SPA", encoding="utf-8")
        (self.dist / "404.html").write_text("missing", encoding="utf-8")
        (self.dist / "asset.js").write_text("asset", encoding="utf-8")
        (self.dist / "assets").mkdir()
        (self.dist / "assets" / "app-abc123.js").write_text("bundled", encoding="utf-8")
        (self.dist / "sobre").mkdir()
        (self.dist / "sobre" / "index.html").write_text("about", encoding="utf-8")
        (self.dist / "blog" / "sistema-lento").mkdir(parents=True)
        (self.dist / "blog" / "sistema-lento" / "index.html").write_text("article", encoding="utf-8")
        (self.dist / "articles" / "example").mkdir(parents=True)
        (self.dist / "articles" / "example" / "index.html").write_text("article", encoding="utf-8")
        self.dist_patch = patch.object(main, "DIST_DIR", self.dist)
        self.dist_patch.start()

    def tearDown(self):
        self.dist_patch.stop()
        self.engine_patch.stop()
        self.engine.dispose()
        self.temporary.cleanup()

    def call(self, method, path, body=None):
        return asyncio.run(request(method, path, body))

    def test_health(self):
        status, body = self.call("GET", "/api/health")
        self.assertEqual((status, json.loads(body)), (200, {"status": "ok"}))

    def test_subscribe_is_persistent_and_duplicates_are_generic(self):
        first = self.call("POST", "/api/subscribe", {"email": "User@Example.com", "consent": True})
        second = self.call("POST", "/api/subscribe", {"email": "user@example.com", "consent": True})
        self.assertEqual(first, second)
        self.assertEqual(first[0], 200)
        self.assertNotIn(b"example.com", first[1])
        with self.engine.connect() as connection:
            rows = connection.execute(select(main.subscribers)).fetchall()
        self.assertEqual(len(rows), 1)
        self.assertEqual(rows[0][:2], ("user@example.com", True))
        self.assertTrue(rows[0][2].endswith("+00:00"))

    def test_rejects_invalid_inputs_without_reflecting_them(self):
        invalid = [
            {"email": "secret-invalid", "consent": True},
            {"email": "a..b@example.com", "consent": True},
            {"email": "a@-example.com", "consent": True},
            {"email": "a" * 65 + "@example.com", "consent": True},
            {"email": "a@" + "x" * 64 + ".com", "consent": True},
            {"email": "a@example.com", "consent": False},
            {"email": "a@example.com", "consent": 1},
            {"email": "a@example.com", "consent": "true"},
            {"email": "a@example.com"},
            {"email": "a@example.com", "consent": True, "extra": "secret"},
        ]
        for payload in invalid:
            with self.subTest(payload=payload):
                status, body = self.call("POST", "/api/subscribe", payload)
                self.assertEqual(status, 422)
                self.assertEqual(json.loads(body), {"detail": "Invalid input."})
        with self.engine.connect() as connection:
            self.assertEqual(connection.execute(select(main.subscribers)).fetchall(), [])

    def test_database_failure_returns_a_generic_error(self):
        with patch.object(main, "get_engine", side_effect=SQLAlchemyError("sensitive detail")):
            status, body = self.call("POST", "/api/subscribe", {"email": "user@example.com", "consent": True})
        self.assertEqual(status, 503)
        self.assertNotIn(b"sensitive", body)
        self.assertNotIn(b"example.com", body)

    def test_static_routes_and_api_404(self):
        self.assertEqual(self.call("GET", "/"), (200, b"SPA"))
        self.assertEqual(self.call("GET", "/artigos/um"), (404, b"missing"))
        self.assertEqual(self.call("GET", "/asset.js"), (200, b"asset"))
        self.assertEqual(self.call("GET", "/assets/app-abc123.js"), (200, b"bundled"))
        self.assertEqual(self.call("GET", "/sobre"), (200, b"about"))
        self.assertEqual(self.call("GET", "/sobre/"), (200, b"about"))
        self.assertEqual(self.call("GET", "/blog/sistema-lento"), (200, b"article"))
        self.assertEqual(self.call("GET", "/articles/example"), (200, b"article"))
        self.assertEqual(self.call("GET", "/articles/example/"), (200, b"article"))
        for path in ("/api/missing", "/api", "/%2561pi/missing", "/data/subscribers.sqlite3", "/missing.js"):
            with self.subTest(path=path):
                self.assertEqual(self.call("GET", path)[0], 404)

    def test_seo_and_content_routes_are_not_intercepted(self):
        status, body = self.call("GET", "/robots.txt")
        self.assertEqual(status, 200)
        self.assertIn(b"https://andersondom.com/sitemap.xml", body)
        status, body = self.call("GET", "/sitemap.xml")
        self.assertEqual(status, 200)
        self.assertIn(b"https://andersondom.com/blog/sistema-lento", body)
        self.assertIn(b"https://andersondom.com/diagnostico", body)
        self.assertEqual(json.loads(self.call("GET", "/api/content")[1]), {
            "posts": ["integracao-de-sistemas", "sistema-lento", "sistema-sob-medida"],
            "updatedAt": "2026-11-25",
        })

    def test_head_serves_prerendered_pages_and_assets(self):
        for path in ("/", "/sobre", "/sobre/", "/blog/sistema-lento", "/assets/app-abc123.js"):
            with self.subTest(path=path):
                self.assertEqual(self.call("HEAD", path), (200, b""))
        self.assertEqual(self.call("HEAD", "/missing")[0], 404)
        self.assertEqual(self.call("GET", "/404.html")[0], 404)

    def test_traversal_and_symlinks_are_rejected(self):
        for path in ("/../secret", "/%2e%2e/secret", "/%252e%252e/secret", "/..\\secret", "/C:/secret"):
            with self.subTest(path=path):
                self.assertEqual(self.call("GET", path)[0], 404)
        self.assertIsNone(main.safe_static_file("../secret"))
        try:
            (self.dist / "outside").symlink_to(self.root, target_is_directory=True)
        except (OSError, NotImplementedError):
            return  # Windows may not permit creating symbolic links.
        self.assertEqual(self.call("GET", "/outside/db/subscriptions.sqlite3")[0], 404)

    def test_missing_build_is_404(self):
        with patch.object(main, "DIST_DIR", self.root / "missing"):
            self.assertEqual(self.call("GET", "/artigo")[0], 404)


class MySQLConfigurationTests(unittest.TestCase):
    def test_mysql_requires_verified_tls(self):
        main.get_engine.cache_clear()
        try:
            with patch.dict(os.environ, {"DATABASE_URL": "mysql+pymysql://test@localhost/test", "DATABASE_SSL_CA": ""}):
                with patch.object(main, "create_engine") as factory:
                    main.get_engine()
            self.assertTrue(factory.call_args.kwargs["connect_args"]["ssl"]["check_hostname"])
        finally:
            main.get_engine.cache_clear()

    def test_sqlite_uses_no_mysql_arguments(self):
        main.get_engine.cache_clear()
        try:
            with patch.dict(os.environ, {"DATABASE_URL": "sqlite://"}):
                with patch.object(main, "create_engine") as factory:
                    main.get_engine()
            self.assertEqual(factory.call_args.kwargs["connect_args"], {})
        finally:
            main.get_engine.cache_clear()


class InitializationTests(unittest.TestCase):
    def setUp(self):
        self.engine = create_engine("sqlite://")
        self.engine_patch = patch.object(init_db, "get_engine", return_value=self.engine)
        self.engine_patch.start()

    def tearDown(self):
        self.engine_patch.stop()
        self.engine.dispose()

    def test_creates_only_the_new_table_and_preserves_it_on_repeat(self):
        with redirect_stdout(io.StringIO()):
            self.assertEqual(init_db.main(), 0)
            self.assertEqual(init_db.main(), 0)
        self.assertTrue(inspect(self.engine).has_table("blog_subscribers"))
        with self.engine.connect() as connection:
            self.assertEqual(connection.execute(select(main.subscribers)).fetchall(), [])

    def test_incompatible_existing_table_is_not_changed(self):
        with self.engine.begin() as connection:
            connection.exec_driver_sql("CREATE TABLE blog_subscribers (email VARCHAR(8) PRIMARY KEY)")
        with redirect_stdout(io.StringIO()):
            self.assertEqual(init_db.main(), 1)
        with self.engine.connect() as connection:
            columns = connection.exec_driver_sql("PRAGMA table_info(blog_subscribers)").fetchall()
        self.assertEqual([row[1] for row in columns], ["email"])


if __name__ == "__main__":
    unittest.main()
