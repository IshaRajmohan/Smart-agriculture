from flask import Blueprint

predict_bp = Blueprint('predict_bp', __name__)

@predict_bp.route('/predict', methods=['GET', 'POST']) # Added GET
def predict():
    return {"prediction": "This is a mock prediction result."}
