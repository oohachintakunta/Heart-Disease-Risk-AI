
import joblib
import numpy as np
from pathlib import Path

MODEL_PATH = Path("models/heart_model.pkl")


class HeartDiseaseModel:
    def __init__(self):
        if not MODEL_PATH.exists():
            raise FileNotFoundError("Heart model not found. Run train_model.py")

        self.model = joblib.load(MODEL_PATH)

    def predict(self, features: dict):
        X = np.array([[
            features["age"],
            features["sex"],
            features["cp"],
            features["trestbps"],
            features["chol"],
            features["fbs"],
            features["restecg"],
            features["thalach"],
            features["exang"],
            features["oldpeak"],
            features["slope"],
            features["ca"],
            features["thal"],
        ]])

        prediction = int(self.model.predict(X)[0])
        probability = float(self.model.predict_proba(X)[0][1])

        if probability < 0.30:
            risk = "Low"
        elif probability < 0.65:
            risk = "Moderate"
        else:
            risk = "High"

        return prediction, probability, risk
