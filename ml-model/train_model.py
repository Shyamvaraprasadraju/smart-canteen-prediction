"""
Smart Canteen Demand Predictor — ML Training Script
Train a RandomForestRegressor model on historical canteen data.
Run:  python train_model.py
"""

import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import mean_absolute_error, r2_score
import joblib
import os
import json

# ── Load dataset ──────────────────────────────────────────────────
DATASET_PATH = os.path.join(os.path.dirname(__file__), "dataset.csv")

df = pd.read_csv(DATASET_PATH)
print(f"✅ Loaded dataset: {len(df)} records")
print(df.head())

# ── Feature engineering ──────────────────────────────────────────
CATEGORICAL_COLS = ["day", "meal", "weather", "event"]
encoders = {}

for col in CATEGORICAL_COLS:
    le = LabelEncoder()
    df[col + "_enc"] = le.fit_transform(df[col])
    encoders[col] = le

# Save encoder mappings for inference
encoder_maps = {col: dict(zip(le.classes_, le.transform(le.classes_).tolist())) for col, le in encoders.items()}
with open("encoder_maps.json", "w") as f:
    json.dump(encoder_maps, f, indent=2)
print("✅ Encoder maps saved to encoder_maps.json")

FEATURES = [col + "_enc" for col in CATEGORICAL_COLS]
TARGET   = "meals_sold"

X = df[FEATURES]
y = df[TARGET]

# ── Train / test split ─────────────────────────────────────────────
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# ── Train model ────────────────────────────────────────────────────
model = RandomForestRegressor(
    n_estimators=200,
    max_depth=12,
    min_samples_split=4,
    min_samples_leaf=2,
    random_state=42,
    n_jobs=-1,
)

print("🔄 Training RandomForestRegressor...")
model.fit(X_train, y_train)

# ── Evaluate ──────────────────────────────────────────────────────
y_pred = model.predict(X_test)
mae    = mean_absolute_error(y_test, y_pred)
r2     = r2_score(y_test, y_pred)
acc    = (1 - mae / y_test.mean()) * 100

print(f"\n📊 Model Evaluation:")
print(f"   MAE        : {mae:.2f} meals")
print(f"   R² Score   : {r2:.4f}")
print(f"   Accuracy   : {acc:.1f}%")

# Feature importance
fi = dict(zip(FEATURES, model.feature_importances_))
print(f"\n🔍 Feature Importances:")
for feat, imp in sorted(fi.items(), key=lambda x: -x[1]):
    print(f"   {feat:20s}: {imp:.4f}")

# ── Save model ────────────────────────────────────────────────────
MODEL_PATH = os.path.join(os.path.dirname(__file__), "model.pkl")
joblib.dump({"model": model, "encoders": encoders, "features": FEATURES}, MODEL_PATH)
print(f"\n✅ Model saved to {MODEL_PATH}")
print("🚀 Training complete!")
