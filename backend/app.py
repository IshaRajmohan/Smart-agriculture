from flask import Flask, jsonify
from routes.predict import predict_bp
from routes.chatbot import chatbot_bp  
from flask_cors import CORS
app = Flask(__name__)

CORS(app)

# Register Blueprints
app.register_blueprint(predict_bp)
app.register_blueprint(chatbot_bp, url_prefix="/api/chatbot")  

@app.route('/')
def home():
    return jsonify({
        "status": "online",
        "message": "Smart Agriculture API is running",
        "endpoints": ["/predict", "/api/chatbot/chat"]
    })

if __name__ == "__main__":
    app.run(debug=True, port=5001)