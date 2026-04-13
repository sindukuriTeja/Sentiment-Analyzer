from flask import Flask, render_template, request, jsonify
from sentiment_analyzer import predict_sentiment

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/analyze', methods=['POST'])
def analyze():
    data = request.json
    text = data.get('text', '')
    
    if not text:
        return jsonify({'error': 'No text provided'}), 400
    
    # Get raw prediction from model
    prediction = predict_sentiment(text)
    
    # Map prediction to emoji format for display
    if prediction == 1 or prediction == "positive":
        sentiment = "Positive 😊"
    elif prediction == 0 or prediction == "negative":
        sentiment = "Negative 😞"
    else:
        sentiment = "Neutral 😐"
    
    return jsonify({'sentiment': sentiment, 'text': text, 'prediction': str(prediction)})

if __name__ == '__main__':
    app.run(debug=True, port=5000)
