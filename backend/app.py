from flask import Flask
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app)  # frontend ne backend sathe connect karva allow kare chhe

@app.route('/api/test')
def test_api():
    return {"message": "Backend is working fine!"}

if __name__ == '__main__':
    app.run(debug=True, port=4000)