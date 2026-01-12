
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from schemas import HeartInput, HeartPredictionResponse
from model import HeartDiseaseModel

app = FastAPI(
    title="Heart Disease Risk Intelligence API",
    description="Real-time cardiovascular risk estimation using ML",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

try:
    heart_model = HeartDiseaseModel()
except Exception as e:
    heart_model = None
    startup_error = str(e)


@app.get("/")
def health():
    return {
        "status": "running",
        "model_loaded": heart_model is not None
    }


@app.post("/predict", response_model=HeartPredictionResponse)
def predict(data: HeartInput):
    if heart_model is None:
        raise HTTPException(status_code=500, detail="Model not loaded")

    prediction, probability, risk = heart_model.predict(data.dict())

    return HeartPredictionResponse(
        prediction=prediction,
        probability=round(probability, 4),
        risk_level=risk
    )
