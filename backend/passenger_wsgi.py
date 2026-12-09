import glob
import site
import sys
from importlib.machinery import SourceFileLoader
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent
PYTHON_TAG = f"python{sys.version_info.major}.{sys.version_info.minor}"

venv_roots = [BACKEND_DIR / ".venv", BACKEND_DIR / "venv", BACKEND_DIR / "env"]
venv_roots += [Path(match) for match in glob.glob(str(Path.home() / "virtualenv" / "**"))]
for root in venv_roots:
    for lib in ("lib", "lib64"):
        site_packages = root / lib / PYTHON_TAG / "site-packages"
        if site_packages.is_dir():
            site.addsitedir(str(site_packages))

from a2wsgi import ASGIMiddleware

main = SourceFileLoader("andersondom_main", str(BACKEND_DIR / "main.py")).load_module()
application = ASGIMiddleware(main.app)
