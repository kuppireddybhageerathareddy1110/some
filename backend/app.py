from flask import Flask, request, jsonify
from flask_cors import CORS  # Import CORS
from transformers import pipeline

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# Load sentiment-analysis pipeline
sentiment_pipeline = pipeline("sentiment-analysis")

@app.route('/api/sentiment', methods=['POST'])
def analyze_sentiment():
    data = request.json
    text = data.get('text', '')
    result = sentiment_pipeline(text)
    return jsonify(result)

if __name__ == '__main__':
    app.run(debug=True)
