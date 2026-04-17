from flask import Flask, jsonify
from flask_cors import CORS
import mysql.connector
import os
import time

app = Flask(__name__)
CORS(app)

def get_db_connection():
    for i in range(10):
        try:
            conn = mysql.connector.connect(
               host=os.getenv('DB_HOST', 'db'),
               user=os.getenv('DB_USER', 'root'),
               password=os.getenv('DB_PASSWORD', 'password123'),
               database=os.getenv('DB_NAME', 'school_db')
            )
            return conn
        except:
            time.sleep(3)
    return None

@app.route('/')
def home():
    return jsonify({"message": "Backend amjilttai aslaa!"})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
