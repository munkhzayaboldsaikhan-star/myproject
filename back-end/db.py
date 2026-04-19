import os
import mysql.connector


def get_server_connection():
    return mysql.connector.connect(
        host=os.getenv("DB_HOST", "localhost"),
        port=int(os.getenv("DB_PORT", "3307")),
        user=os.getenv("DB_USER", "root"),
        password=os.getenv("DB_PASSWORD", "root"),
    )


def get_db_connection():
    return mysql.connector.connect(
        host=os.getenv("DB_HOST", "localhost"),
        port=int(os.getenv("DB_PORT", "3307")),
        user=os.getenv("DB_USER", "root"),
        password=os.getenv("DB_PASSWORD", "root"),
        database=os.getenv("DB_NAME", "zaya_project"),
    )


def init_db():
    conn = get_server_connection()
    cursor = conn.cursor()

    cursor.execute("CREATE DATABASE IF NOT EXISTS zaya_project")
    cursor.execute("USE zaya_project")

    conn.commit()
    conn.close()


if __name__ == "__main__":
    try:
        init_db()
    except mysql.connector.Error as err:
        print("ERROR connecting to MySQL:", err)
        print("Check DB_HOST, DB_PORT, DB_USER, DB_PASSWORD and that MySQL is running.")
