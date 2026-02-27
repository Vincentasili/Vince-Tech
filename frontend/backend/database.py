"""
SmartCourse Kenya DSS — database.py
SQLite database setup, table creation, and helper functions.
Python's built-in sqlite3 module is used — no extra installs needed.
"""

import sqlite3
import os
from contextlib import contextmanager
from dotenv import load_dotenv

load_dotenv()

DB_PATH = os.getenv("DB_PATH", "data/smartcourse.db")


def get_db_path() -> str:
    """Resolve and ensure the data directory exists."""
    path = os.path.abspath(DB_PATH)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    return path


def init_db() -> None:
    """
    Create all tables if they don't already exist.
    Safe to call on every startup — uses IF NOT EXISTS.
    """
    path = get_db_path()
    conn = sqlite3.connect(path)
    conn.execute("PRAGMA journal_mode = WAL")   # better concurrent reads
    conn.execute("PRAGMA foreign_keys = ON")

    conn.executescript("""
        -- ── users ──────────────────────────────────────────────
        CREATE TABLE IF NOT EXISTS users (
            id          TEXT PRIMARY KEY,
            name        TEXT NOT NULL,
            county      TEXT NOT NULL,
            level       TEXT NOT NULL DEFAULT 'KCSE Graduate',
            created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        -- ── assessments ─────────────────────────────────────────
        CREATE TABLE IF NOT EXISTS assessments (
            id              TEXT PRIMARY KEY,
            user_id         TEXT,
            grade           TEXT,
            subject_cluster TEXT,
            school_type     TEXT,
            interests       TEXT,       -- JSON array string e.g. '["tech","data"]'
            career_goal     TEXT,
            income_bracket  TEXT,
            helb            TEXT,
            top_result      TEXT NOT NULL,
            top_score       INTEGER NOT NULL,
            all_results     TEXT,       -- JSON array of top 6 course objects
            created_at      DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id)
        );

        -- ── advisory_logs ────────────────────────────────────────
        CREATE TABLE IF NOT EXISTS advisory_logs (
            id          TEXT PRIMARY KEY,
            user_id     TEXT,
            message     TEXT NOT NULL,
            response    TEXT NOT NULL,
            source      TEXT DEFAULT 'kb',   -- 'kb' | 'ai' | 'fallback'
            created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    """)

    conn.commit()
    conn.close()
    print(f"✅  Database initialised at {path}")


@contextmanager
def get_db():
    """
    Context manager that yields a sqlite3 connection.
    Rows are returned as dict-like sqlite3.Row objects.

    Usage:
        with get_db() as db:
            row = db.execute("SELECT * FROM users WHERE id = ?", (uid,)).fetchone()
    """
    conn = sqlite3.connect(get_db_path())
    conn.row_factory = sqlite3.Row          # row["column_name"] access
    conn.execute("PRAGMA foreign_keys = ON")
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()