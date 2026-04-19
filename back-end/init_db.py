import glob
import importlib.util
import os
from pathlib import Path

from db import get_db_connection, get_server_connection

MIGRATIONS_DIR = Path(__file__).parent / "migrations"
SCHEMA_TABLE = "schema_migrations"


def ensure_database_exists():
    db_name = os.getenv("DB_NAME", "zaya_project")
    conn = get_server_connection()
    cursor = conn.cursor()
    cursor.execute(f"CREATE DATABASE IF NOT EXISTS `{db_name}`")
    conn.commit()
    conn.close()


def ensure_schema_table(conn):
    cursor = conn.cursor()
    cursor.execute(
        f"CREATE TABLE IF NOT EXISTS {SCHEMA_TABLE} ("
        "version VARCHAR(255) PRIMARY KEY, "
        "applied_at DATETIME DEFAULT CURRENT_TIMESTAMP)"
    )
    conn.commit()


def get_applied_migrations(conn):
    cursor = conn.cursor()
    cursor.execute(f"SELECT version FROM {SCHEMA_TABLE}")
    return {row[0] for row in cursor.fetchall()}


def load_migration(path: Path):
    spec = importlib.util.spec_from_file_location(path.stem, path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def run_migrations(conn):
    applied = get_applied_migrations(conn)
    migration_files = sorted(
        p for p in MIGRATIONS_DIR.glob("*.py")
        if p.name != "__init__.py"
    )

    for migration_path in migration_files:
        version = migration_path.stem
        if version in applied:
            continue

        migration = load_migration(migration_path)
        if not hasattr(migration, "upgrade"):
            raise RuntimeError(f"Migration {version} has no upgrade() function")

        cursor = conn.cursor()
        migration.upgrade(cursor)
        cursor.execute(
            f"INSERT INTO {SCHEMA_TABLE} (version) VALUES (%s)",
            (version,),
        )
        conn.commit()
        print(f"Applied migration: {version}")


def init_db():
    ensure_database_exists()

    conn = get_db_connection()
    ensure_schema_table(conn)
    run_migrations(conn)
    conn.close()


if __name__ == "__main__":
    try:
        init_db()
    except Exception as err:
        print("ERROR initializing database:", err)
        print("Check DB_HOST, DB_PORT, DB_USER, DB_PASSWORD and that MySQL is running.")
