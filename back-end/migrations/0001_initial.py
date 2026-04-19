def upgrade(cursor):
    cursor.execute(
        "CREATE TABLE IF NOT EXISTS items ("
        "id INT AUTO_INCREMENT PRIMARY KEY, "
        "name VARCHAR(255) NOT NULL)"
    )


def downgrade(cursor):
    cursor.execute("DROP TABLE IF EXISTS items")
