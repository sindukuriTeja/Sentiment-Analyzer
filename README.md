# Sentiment Analyzer with Voice Input

A ChatGPT-style web interface for sentiment analysis with voice input support.

## Features
- 💬 Chat-like interface
- 🎤 Voice input (speech-to-text)
- ⌨️ Text input
- 😊 Real-time sentiment analysis

## Installation

1. Install dependencies:
```bash
pip install -r requirements.txt
```

Make sure you have the trained model files:
- `sentiment_model.pkl`
- `vectorizer.pkl`

2. Run the application:
```bash
python app.py
```

3. Open your browser and go to:
```
http://localhost:5000
```

## Usage
- Type your message in the text box and click "Send"
- Or click the microphone button 🎤 to speak your message
- The app will analyze the sentiment and display: Positive 😊, Negative 😞, or Neutral 😐

## Note
Voice input requires microphone permissions in your browser. It works best in Chrome, Edge, and Safari.
