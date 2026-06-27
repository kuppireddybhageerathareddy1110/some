from flask import Flask, render_template, request, jsonify
from model import predict_sentiment

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()  # Get JSON data from the AJAX request
    review = data['review']
    
    # Call your sentiment prediction function
    predictions = predict_sentiment(review)

    # Send JSON response back to the client
    return jsonify({
        'review': review,
        'predictions': predictions
    })

if __name__ == '__main__':
    app.run(debug=True)
