from __future__ import annotations

from typing import Any, Mapping

import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder

NUMERIC_COLUMNS = ["age", "oldpeak", "restingbp_final", "chol_final", "maxhr_final"]
CATEGORICAL_COLUMNS = ["sex", "cp_final", "fbs_final", "restecg_final", "exang_final", "slope_final"]
TARGET_COLUMN = "target_final"
MODEL_INPUT_COLUMNS = NUMERIC_COLUMNS + CATEGORICAL_COLUMNS

CATEGORY_ORDER = {
    "sex": ["F", "M"],
    "cp_final": ["TA", "ATA", "NAP", "ASY"],
    "fbs_final": ["No", "Yes"],
    "restecg_final": ["Normal", "ST", "LVH"],
    "exang_final": ["N", "Y"],
    "slope_final": ["Up", "Flat", "Down"],
}

SEX_MAP = {
    "male": "M",
    "m": "M",
    "1": "M",
    "1.0": "M",
    "female": "F",
    "f": "F",
    "0": "F",
    "0.0": "F",
}

CHEST_PAIN_MAP = {
    "1": "TA",
    "1.0": "TA",
    "typical angina": "TA",
    "ta": "TA",
    "2": "ATA",
    "2.0": "ATA",
    "atypical angina": "ATA",
    "ata": "ATA",
    "3": "NAP",
    "3.0": "NAP",
    "non-anginal": "NAP",
    "non-anginal pain": "NAP",
    "nap": "NAP",
    "4": "ASY",
    "4.0": "ASY",
    "asymptomatic": "ASY",
    "asy": "ASY",
}

FBS_MAP = {
    "true": "Yes",
    "yes": "Yes",
    "1": "Yes",
    "1.0": "Yes",
    "false": "No",
    "no": "No",
    "0": "No",
    "0.0": "No",
}

REST_ECG_MAP = {
    "0": "Normal",
    "0.0": "Normal",
    "normal": "Normal",
    "1": "ST",
    "1.0": "ST",
    "st-t abnormality": "ST",
    "st-t wave abnormality": "ST",
    "st": "ST",
    "2": "LVH",
    "2.0": "LVH",
    "lv hypertrophy": "LVH",
    "left ventricular hypertrophy": "LVH",
    "lvh": "LVH",
}

EXANG_MAP = {
    "true": "Y",
    "yes": "Y",
    "y": "Y",
    "1": "Y",
    "1.0": "Y",
    "false": "N",
    "no": "N",
    "n": "N",
    "0": "N",
    "0.0": "N",
}

SLOPE_MAP = {
    "1": "Up",
    "1.0": "Up",
    "upsloping": "Up",
    "up": "Up",
    "2": "Flat",
    "2.0": "Flat",
    "flat": "Flat",
    "3": "Down",
    "3.0": "Down",
    "downsloping": "Down",
    "down": "Down",
}

UI_VALUE_MAP = {
    "sex": {"Male": "M", "Female": "F"},
    "cp_final": {
        "Typical Angina": "TA",
        "Atypical Angina": "ATA",
        "Non-anginal Pain": "NAP",
        "Asymptomatic": "ASY",
    },
    "fbs_final": {"No": "No", "Yes": "Yes", "No (≤ 120 mg/dl)": "No", "Yes (> 120 mg/dl)": "Yes"},
    "restecg_final": {
        "Normal": "Normal",
        "ST-T Abnormality": "ST",
        "LV Hypertrophy": "LVH",
    },
    "exang_final": {"No": "N", "Yes": "Y"},
    "slope_final": {"Upsloping": "Up", "Flat": "Flat", "Downsloping": "Down"},
}


def _normalize_text(value: Any) -> str | None:
    if pd.isna(value):
        return None
    text = str(value).strip()
    return text.lower() if text else None


def normalize_category(value: Any, mapping: Mapping[str, str], ui_mapping: Mapping[str, str] | None = None) -> str | None:
    if value is None or pd.isna(value):
        return None
    if ui_mapping and value in ui_mapping:
        return ui_mapping[value]
    normalized = _normalize_text(value)
    if normalized is None:
        return None
    return mapping.get(normalized, str(value).strip())


def normalize_dataset(frame: pd.DataFrame) -> pd.DataFrame:
    df = frame.copy()
    df["sex"] = df["sex"].map(lambda value: normalize_category(value, SEX_MAP))
    df["cp_final"] = df["cp_final"].map(lambda value: normalize_category(value, CHEST_PAIN_MAP))
    df["fbs_final"] = df["fbs_final"].map(lambda value: normalize_category(value, FBS_MAP))
    df["restecg_final"] = df["restecg_final"].map(lambda value: normalize_category(value, REST_ECG_MAP))
    df["exang_final"] = df["exang_final"].map(lambda value: normalize_category(value, EXANG_MAP))
    df["slope_final"] = df["slope_final"].map(lambda value: normalize_category(value, SLOPE_MAP))
    return df


def build_training_frame(raw_df: pd.DataFrame) -> pd.DataFrame:
    df = raw_df.copy()
    df.columns = df.columns.str.lower()
    df = df.loc[:, ~df.columns.duplicated(keep="first")]

    df["cp_final"] = df["chestpaintype"].fillna(df["cp"])
    df["restingbp_final"] = df["restingbp"].fillna(df["trestbps"])
    df["chol_final"] = df["cholesterol"].fillna(df["chol"])
    df["maxhr_final"] = df["maxhr"].fillna(df["thalch"]).fillna(df["thalach"])
    df["target_final"] = df["heartdisease"].fillna(df["num"]).fillna(df["target"])
    df["fbs_final"] = df["fastingbs"].fillna(df["fbs"])
    df["restecg_final"] = df["restingecg"].fillna(df["restecg"])
    df["exang_final"] = df["exerciseangina"].fillna(df["exang"])
    df["slope_final"] = df["st_slope"].fillna(df["slope"])

    df = df[MODEL_INPUT_COLUMNS + [TARGET_COLUMN]]
    df = normalize_dataset(df)
    df[TARGET_COLUMN] = pd.to_numeric(df[TARGET_COLUMN], errors="coerce").fillna(0).gt(0).astype(int)

    for column in NUMERIC_COLUMNS:
        df[column] = pd.to_numeric(df[column], errors="coerce")

    return df


def build_patient_frame(payload: Mapping[str, Any]) -> pd.DataFrame:
    row = {
        "age": payload["age"],
        "oldpeak": payload["oldpeak"],
        "restingbp_final": payload["restingbp_final"],
        "chol_final": payload["chol_final"],
        "maxhr_final": payload["maxhr_final"],
        "sex": normalize_category(payload["sex"], SEX_MAP, UI_VALUE_MAP["sex"]),
        "cp_final": normalize_category(payload["chest_pain"], CHEST_PAIN_MAP, UI_VALUE_MAP["cp_final"]),
        "fbs_final": normalize_category(payload["fasting_bs"], FBS_MAP, UI_VALUE_MAP["fbs_final"]),
        "restecg_final": normalize_category(payload["resting_ecg"], REST_ECG_MAP, UI_VALUE_MAP["restecg_final"]),
        "exang_final": normalize_category(payload["exercise_angina"], EXANG_MAP, UI_VALUE_MAP["exang_final"]),
        "slope_final": normalize_category(payload["st_slope"], SLOPE_MAP, UI_VALUE_MAP["slope_final"]),
    }
    return pd.DataFrame([row], columns=MODEL_INPUT_COLUMNS)


def make_preprocessor() -> ColumnTransformer:
    categorical_categories = [CATEGORY_ORDER[column] for column in CATEGORICAL_COLUMNS]
    numeric_pipeline = Pipeline([("imputer", SimpleImputer(strategy="median"))])
    categorical_pipeline = Pipeline(
        [
            ("imputer", SimpleImputer(strategy="most_frequent")),
            (
                "onehot",
                OneHotEncoder(
                    categories=categorical_categories,
                    handle_unknown="ignore",
                    sparse_output=False,
                ),
            ),
        ]
    )

    return ColumnTransformer(
        transformers=[
            ("num", numeric_pipeline, NUMERIC_COLUMNS),
            ("cat", categorical_pipeline, CATEGORICAL_COLUMNS),
        ],
        remainder="drop",
        verbose_feature_names_out=False,
    )


def transformed_feature_names(preprocessor: ColumnTransformer) -> list[str]:
    return list(preprocessor.get_feature_names_out())
