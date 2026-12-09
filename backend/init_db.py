import sys

from sqlalchemy import inspect
from sqlalchemy.exc import SQLAlchemyError

from main import get_engine, subscribers


def main():
    try:
        engine = get_engine()
        inspector = inspect(engine)
        if inspector.has_table(subscribers.name):
            columns = {column["name"]: column for column in inspector.get_columns(subscribers.name)}
            primary_key = inspector.get_pk_constraint(subscribers.name).get("constrained_columns", [])
            if not all(name in columns and not columns[name]["nullable"] for name in ("email", "consent", "consented_at")) or primary_key != ["email"] or (getattr(columns["email"]["type"], "length", None) or 0) < 254:
                print("The existing blog_subscribers table is incompatible and was not changed.")
                return 1
            print("The blog_subscribers table already exists and was not changed.")
            return 0
        subscribers.create(engine, checkfirst=True)
        print("The blog_subscribers table was created.")
        return 0
    except (SQLAlchemyError, RuntimeError) as error:
        code = getattr(getattr(error, "orig", None), "args", (None,))[0]
        suffix = f" (database error {code})" if isinstance(code, int) else ""
        print(f"Could not connect to or initialize the database{suffix}.", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
