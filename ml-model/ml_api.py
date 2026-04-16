"""
Smart Canteen Demand Predictor — FastAPI ML Server
Run:  uvicorn ml_api:app --host 0.0.0.0 --port 8000 --reload
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional
import os

app = FastAPI(
    title="Smart Canteen ML API",
    description="RandomForest demand prediction for canteen food management",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Request / Response schemas ─────────────────────────────────────
class PredictRequest(BaseModel):
    day:     str = Field(..., example="Monday")
    meal:    str = Field(..., example="Lunch")
    weather: str = Field(..., example="Sunny")
    event:   Optional[str] = Field("No", example="No")

class Breakdown(BaseModel):
    protein: int
    veg:     int
    dessert: int

class PredictResponse(BaseModel):
    predicted_meals: int
    confidence:      str
    confidence_pct:  int
    insight:         str
    tips:            list[str]
    breakdown:       Breakdown

# ── Routes ─────────────────────────────────────────────────────────
MODEL_AVAILABLE = os.path.exists(os.path.join(os.path.dirname(__file__), "model.pkl"))

@app.get("/")
def root():
    return {
        "service": "Smart Canteen ML API",
        "status":  "online",
        "model":   "loaded" if MODEL_AVAILABLE else "not trained",
        "endpoints": ["/predict-demand", "/health", "/docs"]
    }

@app.get("/health")
def health():
    return {"status": "healthy", "model_loaded": MODEL_AVAILABLE}

@app.post("/predict-demand", response_model=PredictResponse)
def predict_demand(payload: PredictRequest):
    VALID_DAYS    = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]
    VALID_MEALS   = ["Breakfast","Lunch","Dinner"]
    VALID_WEATHER = ["Sunny","Rainy","Cloudy","Windy"]

    if payload.day not in VALID_DAYS:
        raise HTTPException(400, f"Invalid day. Choose from: {VALID_DAYS}")
    if payload.meal not in VALID_MEALS:
        raise HTTPException(400, f"Invalid meal. Choose from: {VALID_MEALS}")
    if payload.weather not in VALID_WEATHER:
        raise HTTPException(400, f"Invalid weather. Choose from: {VALID_WEATHER}")

    if MODEL_AVAILABLE:
        try:
            from predict import predict
            result = predict(payload.day, payload.meal, payload.weather, payload.event or "No")
            return result
        except Exception as e:
            raise HTTPException(500, f"Prediction error: {str(e)}")
    else:
        # Rule-based fallback when model not trained
        import math, random
        base    = 430 if payload.meal == "Lunch" else (290 if payload.meal == "Breakfast" else 330)
        wk_mult = 0.82 if payload.day in ["Saturday","Sunday"] else 1.0
        rain    = 1.10 if payload.weather == "Rainy" else 1.0
        event   = 1.30 if payload.event and payload.event != "No" else 1.0
        pred    = max(80, int(base * wk_mult * rain * event + random.randint(-15, 15)))

        return {
            "predicted_meals": pred,
            "confidence":      "Medium",
            "confidence_pct":  79,
            "insight":         f"Rule-based estimate for {payload.meal} on {payload.day}. Train the model for higher accuracy.",
            "tips":            ["Prepare 10% buffer stock", "Monitor early service demand", "Update by 7AM"],
            "breakdown":       {"protein": round(pred*0.45), "veg": round(pred*0.35), "dessert": round(pred*0.20)}
        }
