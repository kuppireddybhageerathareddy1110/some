from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
from typing import Any

import joblib
import matplotlib.pyplot as plt
import pandas as pd
import shap
from sklearn.base import clone
from sklearn.ensemble import ExtraTreesClassifier, GradientBoostingClassifier, RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, f1_score, precision_score, recall_score, roc_auc_score
from sklearn.model_selection import StratifiedKFold, cross_validate, train_test_split

from .config import DATA_DIR, MODEL_BUNDLE_PATH, OUTPUTS_DIR, SUMMARY_PATH
from .preprocessing import MODEL_INPUT_COLUMNS, TARGET_COLUMN, build_training_frame, make_preprocessor, transformed_feature_names


@dataclass
class TrainingArtifacts:
    bundle: dict[str, Any]
    metrics: pd.DataFrame


def load_training_sources(root: Path | None = None) -> pd.DataFrame:
    base = root or Path.cwd()
    sources = [
        pd.read_csv(base / "heart.csv"),
        pd.read_csv(base / "heart_disease_uci (1).csv"),
        pd.read_csv(base / "cleveland_heart_disease.csv"),
    ]
    merged = pd.concat(sources, ignore_index=True)
    return build_training_frame(merged)


def candidate_models() -> dict[str, Any]:
    return {
        "Logistic Regression": LogisticRegression(
            max_iter=3000,
            class_weight="balanced",
            solver="liblinear",
            random_state=42,
        ),
        "Random Forest": RandomForestClassifier(
            n_estimators=400,
            min_samples_leaf=3,
            class_weight="balanced_subsample",
            random_state=42,
            n_jobs=1,
        ),
        "Extra Trees": ExtraTreesClassifier(
            n_estimators=400,
            min_samples_leaf=2,
            class_weight="balanced_subsample",
            random_state=42,
            n_jobs=1,
        ),
        "Gradient Boosting": GradientBoostingClassifier(random_state=42),
    }


def build_metrics_table(preprocessor, X_train, y_train, X_test, y_test) -> tuple[pd.DataFrame, str]:
    rows: list[dict[str, Any]] = []
    cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    models = candidate_models()

    for name, estimator in models.items():
        pipeline = clone(estimator)
        X_train_transformed = pd.DataFrame(
            preprocessor.fit_transform(X_train),
            columns=transformed_feature_names(preprocessor),
            index=X_train.index,
        )
        X_test_transformed = pd.DataFrame(
            preprocessor.transform(X_test),
            columns=transformed_feature_names(preprocessor),
            index=X_test.index,
        )

        cv_scores = cross_validate(
            clone(estimator),
            X_train_transformed,
            y_train,
            cv=cv,
            scoring={"f1": "f1", "roc_auc": "roc_auc", "accuracy": "accuracy"},
            n_jobs=1,
        )

        pipeline.fit(X_train_transformed, y_train)
        y_pred = pipeline.predict(X_test_transformed)
        y_prob = pipeline.predict_proba(X_test_transformed)[:, 1]

        rows.append(
            {
                "model": name,
                "cv_f1_mean": cv_scores["test_f1"].mean(),
                "cv_f1_std": cv_scores["test_f1"].std(),
                "cv_roc_auc_mean": cv_scores["test_roc_auc"].mean(),
                "test_accuracy": accuracy_score(y_test, y_pred),
                "test_precision": precision_score(y_test, y_pred),
                "test_recall": recall_score(y_test, y_pred),
                "test_f1": f1_score(y_test, y_pred),
                "test_roc_auc": roc_auc_score(y_test, y_prob),
            }
        )

    metrics = pd.DataFrame(rows).sort_values(["cv_f1_mean", "test_roc_auc"], ascending=False).reset_index(drop=True)
    best_model_name = metrics.iloc[0]["model"]
    return metrics, best_model_name


def save_training_outputs(metrics: pd.DataFrame, best_model_name: str, preprocessor, estimator, X_all: pd.DataFrame, y_all: pd.Series) -> dict[str, Any]:
    OUTPUTS_DIR.mkdir(exist_ok=True)
    DATA_DIR.mkdir(exist_ok=True)
    MODEL_BUNDLE_PATH.parent.mkdir(exist_ok=True)

    transformed_all = preprocessor.fit_transform(X_all)
    feature_names = transformed_feature_names(preprocessor)
    transformed_df = pd.DataFrame(transformed_all, columns=feature_names, index=X_all.index)
    transformed_df[TARGET_COLUMN] = y_all.values
    transformed_df.to_csv(DATA_DIR / "final_heart_clean.csv", index=False)

    fitted_model = clone(estimator).fit(transformed_df.drop(columns=[TARGET_COLUMN]), y_all)
    background = transformed_df.drop(columns=[TARGET_COLUMN]).sample(min(200, len(transformed_df)), random_state=42)

    bundle = {
        "model_name": best_model_name,
        "preprocessor": preprocessor,
        "model": fitted_model,
        "feature_names": feature_names,
        "raw_feature_names": MODEL_INPUT_COLUMNS,
        "background": background,
        "metrics": metrics.to_dict(orient="records"),
    }
    joblib.dump(bundle, MODEL_BUNDLE_PATH)
    joblib.dump(feature_names, MODEL_BUNDLE_PATH.parent / "columns.pkl")
    metrics.to_csv(SUMMARY_PATH, index=False)
    return bundle


def create_summary_plot(bundle: dict[str, Any]) -> None:
    model = bundle["model"]
    background = bundle["background"]

    if not hasattr(model, "feature_importances_"):
        return

    importances = pd.DataFrame(
        {"feature": bundle["feature_names"], "importance": model.feature_importances_}
    ).sort_values("importance", ascending=False).head(15)

    plt.figure(figsize=(10, 6))
    plt.barh(importances["feature"], importances["importance"], color="#cc4b37")
    plt.gca().invert_yaxis()
    plt.title(f"Top Feature Importances - {bundle['model_name']}")
    plt.tight_layout()
    plt.savefig(OUTPUTS_DIR / "feature_importance.png", dpi=150)
    plt.close()

    explainer = shap.TreeExplainer(model)
    shap_values = explainer.shap_values(background)
    if isinstance(shap_values, list):
        values = shap_values[1]
    elif getattr(shap_values, "ndim", 0) == 3:
        values = shap_values[:, :, 1]
    else:
        values = shap_values

    plt.figure(figsize=(10, 6))
    shap.summary_plot(values, background, show=False, max_display=15)
    plt.tight_layout()
    plt.savefig(OUTPUTS_DIR / "shap_summary.png", dpi=150, bbox_inches="tight")
    plt.close()


def train_and_save(root: Path | None = None) -> TrainingArtifacts:
    dataset = load_training_sources(root)
    X = dataset[MODEL_INPUT_COLUMNS]
    y = dataset[TARGET_COLUMN]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    preprocessor = make_preprocessor()
    metrics, best_model_name = build_metrics_table(preprocessor, X_train, y_train, X_test, y_test)
    estimator = candidate_models()[best_model_name]
    bundle = save_training_outputs(metrics, best_model_name, preprocessor, estimator, X, y)
    create_summary_plot(bundle)
    return TrainingArtifacts(bundle=bundle, metrics=metrics)
