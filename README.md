# 🔍 AI Sentiment Analyzer

A modern ChatGPT-style web application for real-time sentiment analysis powered by machine learning. Analyze text sentiment with an intuitive interface featuring voice input, chat history, and persistent conversations.

![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)
![Flask](https://img.shields.io/badge/Flask-3.0+-green.svg)
![scikit-learn](https://img.shields.io/badge/scikit--learn-1.6+-orange.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

## ✨ Features

### 🎨 ChatGPT-Style Interface
- **Dark Theme**: Modern, eye-friendly dark mode interface
- **Sidebar Navigation**: Organized chat history with easy access
- **Persistent Storage**: All conversations saved locally in your browser
- **Chat Management**: Create new chats, delete old ones, or clear all history

### 🤖 AI-Powered Analysis
- **Machine Learning Model**: Trained sentiment classifier using scikit-learn
- **Real-time Results**: Instant sentiment analysis (Positive 😊, Negative 😞, Neutral 😐)
- **Text Preprocessing**: Automatic cleaning and normalization of input text

### 🎤 Voice Input
- **Speech-to-Text**: Click the microphone to speak your message
- **Browser-based**: No additional software required
- **Multi-language Support**: Configurable language recognition

### � Responsive Design
- **Mobile-Friendly**: Works seamlessly on phones and tablets
- **Adaptive Layout**: Sidebar toggles on smaller screens
- **Touch Optimized**: Easy to use on touch devices

## 🚀 Quick Start

### Prerequisites
- Python 3.8 or higher
- pip package manager
- Modern web browser (Chrome, Edge, Firefox, Safari)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/sindukuriTeja/Sentiment-Analyzer.git
cd Sentiment-Analyzer
```

2. **Install dependencies**
```bash
pip install -r requirements.txt
```

3. **Verify model files**
Ensure these files are present:
- `sentiment_model.pkl` - Trained sentiment classification model
- `vectorizer.pkl` - TF-IDF vectorizer for text processing

4. **Run the application**
```bash
python app.py
```

5. **Open in browser**
Navigate to: `http://localhost:5000`

## 📖 Usage Guide

### Text Input
1. Type your message in the input box at the bottom
2. Press `Enter` or click the green send button (↑)
3. View the sentiment analysis result instantly

### Voice Input
1. Click the microphone button (🎤)
2. Allow microphone access when prompted
3. Speak your message clearly
4. The text will appear in the input box
5. Click send to analyze

### Chat History
- **New Chat**: Click "➕ New Chat" to start a fresh conversation
- **Load Chat**: Click any chat in the sidebar to reload it
- **Delete Chat**: Hover over a chat and click the "✕" button
- **Clear All**: Click "🗑️ Clear History" to remove all chats

### Keyboard Shortcuts
- `Enter` - Send message
- `Shift + Enter` - New line in message

## 🏗️ Project Structure

```
Sentiment-Analyzer/
├── app.py                          # Flask backend server
├── sentiment_analyzer.py           # ML model and prediction logic
├── sentiment_model.pkl             # Trained sentiment model
├── vectorizer.pkl                  # TF-IDF vectorizer
├── requirements.txt                # Python dependencies
├── emotion-s-detection.ipynb       # Model training notebook
├── templates/
│   └── index.html                  # Main HTML template
├── static/
│   ├── style.css                   # ChatGPT-style CSS
│   └── script.js                   # Frontend logic & chat history
└── README.md                       # Documentation
```

## 🛠️ Technology Stack

### Backend
- **Flask** - Lightweight web framework
- **scikit-learn** - Machine learning library
- **NumPy** - Numerical computing
- **Pickle** - Model serialization

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling (ChatGPT-inspired design)
- **JavaScript (ES6+)** - Interactivity
- **Web Speech API** - Voice recognition
- **LocalStorage API** - Chat persistence

### Machine Learning
- **Logistic Regression** - Classification algorithm
- **TF-IDF Vectorization** - Text feature extraction
- **Text Preprocessing** - Cleaning and normalization

## 📊 Model Information

The sentiment analysis model is trained using:
- **Algorithm**: Logistic Regression
- **Features**: TF-IDF (Term Frequency-Inverse Document Frequency)
- **Classes**: Positive (1), Negative (0), Neutral
- **Training**: See `emotion-s-detection.ipynb` for details

## 🎯 API Endpoints

### `GET /`
Returns the main application interface

### `POST /analyze`
Analyzes sentiment of provided text

**Request Body:**
```json
{
  "text": "Your message here"
}
```

**Response:**
```json
{
  "sentiment": "Positive �",
  "text": "Your message here",
  "prediction": "1"
}
```

## 🔧 Configuration

### Voice Recognition Language
Edit `static/script.js`:
```javascript
recognition.lang = 'en-US';  // Change to your preferred language
```

### Server Port
Edit `app.py`:
```python
app.run(debug=True, port=5000)  # Change port number
```

## 🌐 Browser Compatibility

| Feature | Chrome | Edge | Firefox | Safari |
|---------|--------|------|---------|--------|
| Text Input | ✅ | ✅ | ✅ | ✅ |
| Voice Input | ✅ | ✅ | ❌ | ✅ |
| Chat History | ✅ | ✅ | ✅ | ✅ |
| Dark Theme | ✅ | ✅ | ✅ | ✅ |

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**Sindukuri Teja**
- GitHub: [@sindukuriTeja](https://github.com/sindukuriTeja)

## 🙏 Acknowledgments

- Inspired by ChatGPT's user interface
- Built with Flask and scikit-learn
- Voice recognition powered by Web Speech API

## 📧 Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

⭐ If you find this project useful, please consider giving it a star!
