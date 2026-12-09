import os
import re
import subprocess
import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent
VENV_DIR = BACKEND_DIR / ".venv"
VENV_PYTHON = VENV_DIR / ("Scripts/python.exe" if os.name == "nt" else "bin/python")


def sanitize(text: str) -> str:
    return re.sub(r"(?i)(mysql(?:\+\w+)?://[^/:@\s]+:)[^@\s]+@", r"\1*****@", text)


def describe(error: BaseException) -> str:
    parts = []
    current = error
    while current is not None and len(parts) < 5:
        parts.append(f"{type(current).__name__}: {sanitize(str(current))}")
        current = current.__cause__ or current.__context__
    return " | ".join(parts)


def main():
    try:
        if not VENV_PYTHON.is_file():
            subprocess.run([sys.executable, "-m", "venv", str(VENV_DIR)], check=True)
        if Path(sys.prefix).resolve() != VENV_DIR.resolve():
            result = subprocess.run([str(VENV_PYTHON), str(Path(__file__).resolve()), *sys.argv[1:]])
            return result.returncode

        subprocess.run(
            [sys.executable, "-m", "pip", "install", "-r", str(BACKEND_DIR / "requirements.txt")],
            check=True,
        )
        print("Dependências instaladas.")

        from main import get_engine

        engine = get_engine()
        try:
            with engine.connect() as connection:
                connection.exec_driver_sql("SELECT 1")
        finally:
            engine.dispose()
        print("Dependências instaladas e conexão com o banco validada.")
        return 0
    except Exception as error:
        print(f"Falha: {describe(error)}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
