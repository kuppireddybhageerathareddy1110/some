from __future__ import annotations

import warnings

import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
import streamlit as st

from heart_predictor.inference import explain_patient, load_bundle, predict_patient, top_contributors

warnings.filterwarnings("ignore")

st.set_page_config(page_title="Heart Disease Prediction", page_icon="Heart", layout="wide")


@st.cache_resource
def get_bundle():
    return load_bundle()


bundle = get_bundle()


def feature_defaults() -> dict[str, int | float]:
    return {
        "age": 55,
        "restingbp_final": 120,
        "chol_final": 200,
        "maxhr_final": 165,
        "oldpeak": 0.5,
    }


def risk_band(probability: float) -> tuple[str, str]:
    if probability >= 0.7:
        return "High Risk", "#c0392b"
    if probability >= 0.4:
        return "Medium Risk", "#d68910"
    return "Low Risk", "#1e8449"


def render_header() -> None:
    st.markdown(
        """
        <style>
        .hero {padding: 1.5rem 1.75rem; border-radius: 18px; background: linear-gradient(135deg, #fff4ed, #f6fbff);}
        .hero h1 {margin: 0; color: #8e2c1c; font-size: 2.4rem;}
        .hero p {margin: 0.6rem 0 0; color: #334155; font-size: 1rem;}
        .card {padding: 1rem 1.2rem; border-radius: 16px; background: #f8fafc; border: 1px solid #e2e8f0;}
        </style>
        <div class="hero">
            <h1>Heart Disease Risk Assessment</h1>
            <p>Shared training and inference pipeline with normalized categories, stable one-hot encoding, and explainable predictions.</p>
        </div>
        """,
        unsafe_allow_html=True,
    )


def patient_form(prefix: str = "") -> dict[str, str | float]:
    defaults = feature_defaults()
    col1, col2 = st.columns(2)
    with col1:
        age = st.number_input("Age", min_value=18, max_value=100, value=defaults["age"], key=f"{prefix}age")
        sex = st.selectbox("Biological Sex", ["Male", "Female"], key=f"{prefix}sex")
        chest_pain = st.selectbox(
            "Chest Pain Type",
            ["Typical Angina", "Atypical Angina", "Non-anginal Pain", "Asymptomatic"],
            index=1,
            key=f"{prefix}cp",
        )
        restingbp_final = st.number_input(
            "Resting BP (mm Hg)", min_value=80, max_value=240, value=defaults["restingbp_final"], key=f"{prefix}bp"
        )
        chol_final = st.number_input(
            "Cholesterol (mg/dl)", min_value=80, max_value=700, value=defaults["chol_final"], key=f"{prefix}chol"
        )
    with col2:
        maxhr_final = st.number_input(
            "Max Heart Rate", min_value=60, max_value=220, value=defaults["maxhr_final"], key=f"{prefix}maxhr"
        )
        oldpeak = st.number_input(
            "ST Depression (Oldpeak)", min_value=0.0, max_value=10.0, value=defaults["oldpeak"], step=0.1, key=f"{prefix}oldpeak"
        )
        fasting_bs = st.selectbox("Fasting Blood Sugar", ["No", "Yes"], key=f"{prefix}fbs")
        resting_ecg = st.selectbox("Resting ECG", ["Normal", "ST-T Abnormality", "LV Hypertrophy"], key=f"{prefix}ecg")
        exercise_angina = st.selectbox("Exercise Angina", ["No", "Yes"], key=f"{prefix}exang")
        st_slope = st.selectbox("ST Slope", ["Upsloping", "Flat", "Downsloping"], key=f"{prefix}slope")

    return {
        "age": float(age),
        "sex": sex,
        "chest_pain": chest_pain,
        "restingbp_final": float(restingbp_final),
        "chol_final": float(chol_final),
        "maxhr_final": float(maxhr_final),
        "oldpeak": float(oldpeak),
        "fasting_bs": fasting_bs,
        "resting_ecg": resting_ecg,
        "exercise_angina": exercise_angina,
        "st_slope": st_slope,
    }


def single_prediction_page() -> None:
    st.subheader("Single Prediction")
    with st.form("single_prediction"):
        payload = patient_form()
        submitted = st.form_submit_button("Run Analysis", use_container_width=True)

    if not submitted:
        return

    result = predict_patient(bundle, payload)
    shap_values, _ = explain_patient(bundle, result["transformed"])
    risk_factors, protective_factors = top_contributors(bundle["feature_names"], shap_values, result["transformed"])
    label, color = risk_band(result["probability"])

    col1, col2 = st.columns([1.1, 1])
    with col1:
        st.markdown(
            f"""
            <div class="card">
                <h3 style="margin:0; color:{color};">{label}</h3>
                <p style="font-size:2rem; margin:0.4rem 0 0;">{result['probability']:.1%}</p>
                <p style="margin:0.4rem 0 0; color:#475569;">Prediction: {"Disease" if result["prediction"] == 1 else "No Disease"}</p>
                <p style="margin:0.2rem 0 0; color:#64748b;">Model: {bundle["model_name"]}</p>
            </div>
            """,
            unsafe_allow_html=True,
        )

        gauge = go.Figure(
            go.Indicator(
                mode="gauge+number",
                value=result["probability"] * 100,
                number={"suffix": "%"},
                gauge={
                    "axis": {"range": [0, 100]},
                    "bar": {"color": color},
                    "steps": [
                        {"range": [0, 40], "color": "#d5f5e3"},
                        {"range": [40, 70], "color": "#fdebd0"},
                        {"range": [70, 100], "color": "#fadbd8"},
                    ],
                },
                title={"text": "Disease Probability"},
            )
        )
        gauge.update_layout(height=300, margin=dict(l=20, r=20, t=60, b=20))
        st.plotly_chart(gauge, use_container_width=True)

    with col2:
        contributors = pd.DataFrame(
            {
                "feature": bundle["feature_names"],
                "impact": shap_values,
                "value": result["transformed"].iloc[0].values,
            }
        ).sort_values("impact", key=lambda col: col.abs(), ascending=False).head(10)
        contributors["direction"] = contributors["impact"].apply(lambda val: "Increases Risk" if val > 0 else "Decreases Risk")
        fig = px.bar(
            contributors.sort_values("impact"),
            x="impact",
            y="feature",
            color="direction",
            orientation="h",
            color_discrete_map={"Increases Risk": "#c0392b", "Decreases Risk": "#1e8449"},
            title="Top Feature Contributions",
        )
        fig.update_layout(height=420, margin=dict(l=20, r=20, t=50, b=20))
        st.plotly_chart(fig, use_container_width=True)

    col1, col2 = st.columns(2)
    with col1:
        st.markdown("**Risk Factors**")
        for item in risk_factors or ["None surfaced strongly for this case"]:
            st.write(f"- {item}")
    with col2:
        st.markdown("**Protective Factors**")
        for item in protective_factors or ["None surfaced strongly for this case"]:
            st.write(f"- {item}")


def batch_prediction_page() -> None:
    st.subheader("Batch Prediction")
    st.write("Upload a CSV with the same field names used in the single prediction form.")
    uploaded = st.file_uploader("Patient CSV", type=["csv"])
    if uploaded is None:
        return

    df = pd.read_csv(uploaded)
    st.dataframe(df.head(), use_container_width=True)
    if not st.button("Predict Batch", use_container_width=True):
        return

    predictions: list[str] = []
    probabilities: list[float] = []
    risk_levels: list[str] = []
    for _, row in df.iterrows():
        payload = {key: row[key] for key in row.index}
        result = predict_patient(bundle, payload)
        label, _ = risk_band(result["probability"])
        predictions.append("Disease" if result["prediction"] == 1 else "No Disease")
        probabilities.append(result["probability"])
        risk_levels.append(label)

    output = df.copy()
    output["prediction"] = predictions
    output["probability"] = probabilities
    output["risk_level"] = risk_levels
    st.dataframe(output, use_container_width=True)
    st.download_button("Download Results", output.to_csv(index=False), "heart_predictions.csv", "text/csv")


def model_page() -> None:
    st.subheader("Model Summary")
    metrics = pd.DataFrame(bundle["metrics"])
    st.dataframe(metrics, use_container_width=True)

    if metrics.empty:
        return

    fig = px.bar(
        metrics.melt(id_vars="model", value_vars=["cv_f1_mean", "cv_roc_auc_mean", "test_f1", "test_roc_auc"]),
        x="value",
        y="model",
        color="variable",
        barmode="group",
        orientation="h",
        title="Training and Holdout Metrics",
    )
    fig.update_layout(height=500, margin=dict(l=20, r=20, t=50, b=20))
    st.plotly_chart(fig, use_container_width=True)


def about_page() -> None:
    st.subheader("About")
    st.write(
        """
        This version fixes the previous categorical encoding bug by sharing one preprocessing pipeline
        across training, API inference, and the Streamlit UI. Category normalization now happens before
        one-hot encoding, and the saved model bundle stores the exact transformed feature names used at training time.
        """
    )
    st.write(
        """
        The app is for educational and research use only. It does not replace medical diagnosis or treatment.
        """
    )


render_header()
page = st.sidebar.radio("Navigate", ["Single Prediction", "Batch Prediction", "Model Summary", "About"])

if page == "Single Prediction":
    single_prediction_page()
elif page == "Batch Prediction":
    batch_prediction_page()
elif page == "Model Summary":
    model_page()
else:
    about_page()
