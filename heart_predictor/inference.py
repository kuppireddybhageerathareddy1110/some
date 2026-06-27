from __future__ import annotations

from typing import Any, Iterable

import joblib
import numpy as np
import pandas as pd
import shap

from .config import MODEL_BUNDLE_PATH
from .preprocessing import build_patient_frame

NUMERIC_FEATURES = {"age", "oldpeak", "restingbp_final", "chol_final", "maxhr_final"}


def load_bundle() -> dict[str, Any]:
    return joblib.load(MODEL_BUNDLE_PATH)


def transform_patient(bundle: dict[str, Any], payload: dict[str, Any]) -> tuple[pd.DataFrame, pd.DataFrame]:
    patient_raw = build_patient_frame(payload)
    transformed = bundle["preprocessor"].transform(patient_raw)
    patient_df = pd.DataFrame(transformed, columns=bundle["feature_names"])
    return patient_raw, patient_df


def predict_patient(bundle: dict[str, Any], payload: dict[str, Any]) -> dict[str, Any]:
    _, patient_df = transform_patient(bundle, payload)
    model = bundle["model"]
    prediction = int(model.predict(patient_df)[0])
    probability = float(model.predict_proba(patient_df)[0][1])
    return {"prediction": prediction, "probability": probability, "transformed": patient_df}


def _tree_shap_values(explainer, patient_df: pd.DataFrame) -> np.ndarray:
    raw = explainer.shap_values(patient_df)
    if isinstance(raw, list):
        return raw[1][0]
    if getattr(raw, "ndim", 0) == 3:
        return raw[0, :, 1]
    return raw[0]


def explain_patient(bundle: dict[str, Any], patient_df: pd.DataFrame) -> tuple[np.ndarray, float]:
    model = bundle["model"]
    if hasattr(model, "feature_importances_"):
        explainer = shap.TreeExplainer(model)
        return _tree_shap_values(explainer, patient_df), float(np.ravel(explainer.expected_value)[-1])

    background = bundle["background"]
    explainer = shap.Explainer(model.predict_proba, background)
    explanation = explainer(patient_df)
    values = explanation.values[0, :, 1]
    base = float(explanation.base_values[0, 1])
    return values, base


def top_contributors(feature_names: Iterable[str], values: np.ndarray, patient_df: pd.DataFrame, limit: int = 5) -> tuple[list[str], list[str]]:
    impacts = sorted(
        zip(feature_names, values, patient_df.iloc[0].tolist()),
        key=lambda item: abs(item[1]),
        reverse=True,
    )
    filtered = []
    for name, shap_value, value in impacts:
        if name not in NUMERIC_FEATURES and float(value) == 0.0:
            continue
        filtered.append((name, shap_value, value))
    risk = [f"{name} ({value:.2f})" for name, shap_value, value in filtered if shap_value > 0][:limit]
    protective = [f"{name} ({value:.2f})" for name, shap_value, value in filtered if shap_value < 0][:limit]
    return risk, protective
