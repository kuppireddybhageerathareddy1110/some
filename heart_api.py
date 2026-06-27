from __future__ import annotations

from contextlib import asynccontextmanager
from datetime import datetime
from io import BytesIO
from typing import Any

import base64
import logging

import matplotlib
import matplotlib.pyplot as plt
import pandas as pd
import shap
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, field_validator

from heart_predictor.inference import explain_patient, load_bundle, predict_patient, top_contributors

matplotlib.use("Agg")

logger = logging.getLogger(__name__)
logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")

bundle = load_bundle()

FEATURE_LABELS = {
    "age": "Age",
    "oldpeak": "ST Depression (Oldpeak)",
    "restingbp_final": "Resting Blood Pressure",
    "chol_final": "Cholesterol",
    "maxhr_final": "Maximum Heart Rate",
    "sex_F": "Biological Sex: Female",
    "sex_M": "Biological Sex: Male",
    "cp_final_TA": "Chest Pain: Typical Angina",
    "cp_final_ATA": "Chest Pain: Atypical Angina",
    "cp_final_NAP": "Chest Pain: Non-anginal Pain",
    "cp_final_ASY": "Chest Pain: Asymptomatic",
    "fbs_final_No": "Fasting Blood Sugar: No",
    "fbs_final_Yes": "Fasting Blood Sugar: Yes",
    "restecg_final_Normal": "Resting ECG: Normal",
    "restecg_final_ST": "Resting ECG: ST-T Abnormality",
    "restecg_final_LVH": "Resting ECG: LV Hypertrophy",
    "exang_final_N": "Exercise Angina: No",
    "exang_final_Y": "Exercise Angina: Yes",
    "slope_final_Up": "ST Slope: Upsloping",
    "slope_final_Flat": "ST Slope: Flat",
    "slope_final_Down": "ST Slope: Downsloping",
}


class PatientInput(BaseModel):
    age: float = Field(..., ge=18, le=120)
    sex: str
    oldpeak: float = Field(..., ge=0, le=10)
    chest_pain: str
    restingbp_final: float = Field(..., ge=80, le=240)
    chol_final: float = Field(..., ge=80, le=700)
    maxhr_final: float = Field(..., ge=60, le=220)
    fasting_bs: str
    resting_ecg: str
    exercise_angina: str
    st_slope: str

    @field_validator("sex")
    @classmethod
    def validate_sex(cls, value: str) -> str:
        valid = {"Male", "Female"}
        if value not in valid:
            raise ValueError(f"sex must be one of {sorted(valid)}")
        return value

    @field_validator("chest_pain")
    @classmethod
    def validate_chest_pain(cls, value: str) -> str:
        valid = {"Typical Angina", "Atypical Angina", "Non-anginal Pain", "Asymptomatic"}
        if value not in valid:
            raise ValueError(f"chest_pain must be one of {sorted(valid)}")
        return value

    @field_validator("fasting_bs")
    @classmethod
    def validate_fasting_bs(cls, value: str) -> str:
        valid = {"No", "Yes"}
        if value not in valid:
            raise ValueError(f"fasting_bs must be one of {sorted(valid)}")
        return value

    @field_validator("resting_ecg")
    @classmethod
    def validate_resting_ecg(cls, value: str) -> str:
        valid = {"Normal", "ST-T Abnormality", "LV Hypertrophy"}
        if value not in valid:
            raise ValueError(f"resting_ecg must be one of {sorted(valid)}")
        return value

    @field_validator("exercise_angina")
    @classmethod
    def validate_exercise_angina(cls, value: str) -> str:
        valid = {"No", "Yes"}
        if value not in valid:
            raise ValueError(f"exercise_angina must be one of {sorted(valid)}")
        return value

    @field_validator("st_slope")
    @classmethod
    def validate_st_slope(cls, value: str) -> str:
        valid = {"Upsloping", "Flat", "Downsloping"}
        if value not in valid:
            raise ValueError(f"st_slope must be one of {sorted(valid)}")
        return value


def get_risk_level(probability: float) -> str:
    if probability >= 0.7:
        return "HIGH"
    if probability >= 0.4:
        return "MEDIUM"
    return "LOW"


def format_factor(entry: str) -> str:
    feature_name, value_with_paren = entry.split(" (", 1)
    label = FEATURE_LABELS.get(feature_name, feature_name.replace("_", " ").title())
    return f"{label} ({value_with_paren}"


def display_label(feature_name: str) -> str:
    return FEATURE_LABELS.get(feature_name, feature_name.replace("_", " ").title())


def build_payload(patient: PatientInput) -> dict[str, Any]:
    return patient.model_dump()


def png_response_from_figure() -> str:
    buf = BytesIO()
    plt.savefig(buf, format="png", bbox_inches="tight", dpi=150)
    buf.seek(0)
    encoded = base64.b64encode(buf.read()).decode()
    plt.close()
    return encoded


@asynccontextmanager
async def lifespan(_: FastAPI):
    logger.info("Heart Disease API started with %s", bundle["model_name"])
    yield
    logger.info("Heart Disease API stopped")


app = FastAPI(title="Heart Disease Prediction API", version="3.0.0", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {"message": "Heart Disease Prediction API", "model": bundle["model_name"], "status": "running"}


@app.get("/health")
async def health():
    return {
        "status": "healthy",
        "model_loaded": True,
        "model_name": bundle["model_name"],
        "features_count": len(bundle["feature_names"]),
        "timestamp": datetime.now().isoformat(),
    }


@app.post("/predict")
async def predict(patient: PatientInput):
    try:
        payload = build_payload(patient)
        result = predict_patient(bundle, payload)
        shap_values, _ = explain_patient(bundle, result["transformed"])
        risk_factors, protective_factors = top_contributors(bundle["feature_names"], shap_values, result["transformed"])
        risk_factors = [format_factor(entry) for entry in risk_factors]
        protective_factors = [format_factor(entry) for entry in protective_factors]

        return {
            "prediction": "Disease" if result["prediction"] == 1 else "No Disease",
            "probability": result["probability"],
            "confidence_interval": {
                "lower": max(0.0, result["probability"] - 0.05),
                "upper": min(1.0, result["probability"] + 0.05),
                "confidence_level": 0.95,
            },
            "risk_level": get_risk_level(result["probability"]),
            "risk_factors": risk_factors,
            "protective_factors": protective_factors,
            "timestamp": datetime.now().isoformat(),
        }
    except Exception as exc:
        logger.exception("Prediction failed")
        raise HTTPException(status_code=500, detail=str(exc)) from exc


@app.post("/explain/waterfall")
async def explain_waterfall(patient: PatientInput):
    try:
        payload = build_payload(patient)
        result = predict_patient(bundle, payload)
        shap_values, base_value = explain_patient(bundle, result["transformed"])

        explanation = shap.Explanation(
            values=shap_values,
            base_values=base_value,
            data=result["transformed"].iloc[0],
            feature_names=[display_label(name) for name in bundle["feature_names"]],
        )

        plt.figure(figsize=(12, 8))
        shap.plots.waterfall(explanation, show=False, max_display=15)
        plt.title("SHAP Waterfall Plot")
        plt.tight_layout()
        return {"plot": png_response_from_figure(), "type": "waterfall"}
    except Exception as exc:
        logger.exception("Waterfall explanation failed")
        raise HTTPException(status_code=500, detail=str(exc)) from exc


@app.get("/explain/summary")
async def explain_summary():
    try:
        background = bundle["background"]
        background_labeled = background.rename(columns={name: display_label(name) for name in background.columns})
        model = bundle["model"]
        if hasattr(model, "feature_importances_"):
            explainer = shap.TreeExplainer(model)
            raw = explainer.shap_values(background)
            if isinstance(raw, list):
                values = raw[1]
            elif getattr(raw, "ndim", 0) == 3:
                values = raw[:, :, 1]
            else:
                values = raw
        else:
            explainer = shap.Explainer(model.predict_proba, background)
            explanation = explainer(background)
            values = explanation.values[:, :, 1]

        plt.figure(figsize=(12, 8))
        shap.summary_plot(values, background_labeled, show=False, max_display=15)
        plt.title("Global SHAP Summary")
        plt.tight_layout()
        return {"plot": png_response_from_figure(), "type": "summary"}
    except Exception as exc:
        logger.exception("Summary explanation failed")
        raise HTTPException(status_code=500, detail=str(exc)) from exc


@app.get("/explain/importance")
async def explain_importance():
    try:
        model = bundle["model"]
        if not hasattr(model, "feature_importances_"):
            raise HTTPException(status_code=400, detail="Feature importance is unavailable for this model type")

        feature_frame = pd.DataFrame(
            {
                "Feature": [FEATURE_LABELS.get(name, name) for name in bundle["feature_names"]],
                "Importance": model.feature_importances_,
            }
        ).sort_values("Importance", ascending=False).head(15)

        plt.figure(figsize=(12, 8))
        plt.barh(feature_frame["Feature"], feature_frame["Importance"], color="#c4513d")
        plt.gca().invert_yaxis()
        plt.title("Feature Importance")
        plt.tight_layout()
        return {"plot": png_response_from_figure(), "type": "importance"}
    except HTTPException:
        raise
    except Exception as exc:
        logger.exception("Importance explanation failed")
        raise HTTPException(status_code=500, detail=str(exc)) from exc


@app.get("/model/info")
async def model_info():
    metrics = pd.DataFrame(bundle["metrics"])
    return {
        "model_name": bundle["model_name"],
        "feature_names": bundle["feature_names"],
        "metrics": metrics.to_dict(orient="records"),
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, host="0.0.0.0", port=8001, log_level="info")
