import pickle
import re

# Load model again (to simulate real usage)
model = pickle.load(open("sentiment_model.pkl", "rb"))
vectorizer = pickle.load(open("vectorizer.pkl", "rb"))

def clean_text(text):
    """Clean and preprocess text"""
    text = text.lower()
    text = re.sub(r'http\S+|www\S+|https\S+', '', text, flags=re.MULTILINE)
    text = re.sub(r'\@\w+|\#', '', text)
    text = re.sub(r'[^a-zA-Z\s]', '', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

def predict_sentiment(text):
    text = clean_text(text)
    text_vec = vectorizer.transform([text])
    return model.predict(text_vec)[0]

# Test input
if __name__ == "__main__":
    while True:
        user_input = input("Enter text (or type 'exit'): ")
        if user_input.lower() == "exit":
            break
        print("Sentiment:", predict_sentiment(user_input))

# Testing loop
if __name__ == "__main__":
    print("🔍 Sentiment Analysis Tester")
    print("Type 'exit' to stop\n")
    while True:
        user_input = input("Enter text: ")
        if user_input.lower() == "exit":
            print("✅ Exiting...")
            break
        result = predict_sentiment(user_input)
        print("👉 Sentiment:", result)
