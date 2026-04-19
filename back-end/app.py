from flask import Flask, request, jsonify
from flask_cors import CORS
from db import get_db_connection
from init_db import init_db

app = Flask(__name__)
CORS(app)

# GET items
@app.route("/items", methods=["GET"])
def get_items():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT * FROM items")
    items = cursor.fetchall()

    conn.close()
    return jsonify(items)

# POST item
@app.route("/items", methods=["POST"])
def add_item():
    data = request.json

    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("INSERT INTO items (name) VALUES (%s)", (data["name"],))
    conn.commit()

    conn.close()
    return jsonify({"message": "Item added"})


if __name__ == "__main__":
    try:
        init_db()
    except Exception as err:
        print("Database initialization failed:", err)

    app.run(debug=True, host="0.0.0.0", port=5000)
