# ai_service/app.py
# Upgraded AI service using a transformer model for emotion detection.

from flask import Flask, request, jsonify
from flask_cors import CORS
from transformers import AutoTokenizer, AutoModelForSequenceClassification
import torch
import torch.nn.functional as F

app = Flask(__name__)
CORS(app)

# -------- LOAD TRANSFORMER MODEL -------- #
MODEL_NAME = "j-hartmann/emotion-english-distilroberta-base"

tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)
model = AutoModelForSequenceClassification.from_pretrained(MODEL_NAME)

# Emotion labels for the model
EMOTIONS = ["anger", "disgust", "fear", "joy", "neutral", "sadness", "surprise"]


def detect_emotion_ml(text: str) -> str:
    """
    Uses a transformer-based model to detect the dominant emotion in a sentence.
    Returns emotion label (string).
    """

    inputs = tokenizer(text, return_tensors="pt", truncation=True)
    with torch.no_grad():
        logits = model(**inputs).logits
        probs = F.softmax(logits, dim=1)

    emotion_id = torch.argmax(probs).item()
    return EMOTIONS[emotion_id]


# -------- EMOTION → RESPONSE LOGIC -------- #

RESPONSES = {
    "sadness": "I'm really sorry you're feeling low. You’re not alone — I'm here with you. Want to share what's bothering you?",
    "anger": "It sounds like something made you upset. I'm here to help you calm your mind. What happened?",
    "fear": "That sounds scary or stressful. I’m here with you — want to talk through it?",
    "disgust": "It sounds like something bothered you deeply. I'm here if you want to talk about it.",
    "joy": "That's amazing! I'm really glad to hear that. What made you feel so good?",
    "surprise": "Oh wow — that must have been unexpected! Tell me more.",
    "neutral": "I’m here to listen. Tell me more about what's on your mind."
}


# -------- API ENDPOINT -------- #
@app.route("/analyze", methods=["POST"])
def analyze():
    data = request.get_json()

    if not data or "message" not in data:
        return jsonify({"error": "Message missing"}), 400

    message = data["message"]

    # Detect emotion using ML model
    emotion = detect_emotion_ml(message)

    # Choose appropriate supportive reply
    reply = RESPONSES.get(emotion, RESPONSES["neutral"])

    return jsonify({
        "emotion": emotion,
        "reply": reply
    })


# -------- START SERVER -------- #
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)
