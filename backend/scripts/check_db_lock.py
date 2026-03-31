import sqlite3
import os

db_path = 'backend/rehab.db'
print(f"Checking DB at {db_path}...")
try:
    conn = sqlite3.connect(db_path, timeout=5)
    cursor = conn.cursor()
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
    print("Tables:", cursor.fetchall())
    conn.close()
    print("DB check SUCCESS")
except Exception as e:
    print(f"DB check FAILURE: {e}")
