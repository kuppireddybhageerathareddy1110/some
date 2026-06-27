import streamlit as st
import pandas as pd
import numpy as np
import joblib
import pickle
import shap
import matplotlib.pyplot as plt

st.set_page_config(page_title="Stroke Risk Prediction", layout="wide")

# -----------------------------
# Load Model
# -----------------------------
model = joblib.load("stroke_model.pkl")
feature_names = pickle.load(open("feature_names.pkl", "rb"))

preprocessor = model.named_steps["preprocessor"]
classifier = model.named_steps["classifier"]

st.title("🧠 Stroke Risk Prediction with Explainable AI")

st.markdown("Enter patient information below:")

# -----------------------------
# Input Form
# -----------------------------
col1, col2 = st.columns(2)

with col1:
    gender = st.selectbox("Gender", ["Male", "Female"])
    age = st.slider("Age", 1, 100, 50)
    hypertension = st.selectbox("Hypertension", [0, 1])
    heart_disease = st.selectbox("Heart Disease", [0, 1])
    ever_married = st.selectbox("Ever Married", ["Yes", "No"])

with col2:
    work_type = st.selectbox(
        "Work Type",
        ["Private", "Self-employed", "Govt_job", "children", "Never_worked"]
    )
    residence_type = st.selectbox("Residence Type", ["Urban", "Rural"])
    avg_glucose_level = st.number_input("Average Glucose Level", 50.0, 300.0, 100.0)
    bmi = st.number_input("BMI", 10.0, 60.0, 25.0)
    smoking_status = st.selectbox(
        "Smoking Status",
        ["never smoked", "formerly smoked", "smokes", "Unknown"]
    )

# -----------------------------
# Prediction Button
# -----------------------------
if st.button("Predict Stroke Risk"):

    # Create patient dataframe
    patient = pd.DataFrame([{
        "gender": gender,
        "age": age,
        "hypertension": hypertension,
        "heart_disease": heart_disease,
        "ever_married": ever_married,
        "work_type": work_type,
        "Residence_type": residence_type,
        "avg_glucose_level": avg_glucose_level,
        "bmi": bmi,
        "smoking_status": smoking_status
    }])

    # Feature Engineering
    patient["age_glucose"] = patient["age"] * patient["avg_glucose_level"]
    patient["bmi_age_ratio"] = patient["bmi"] / (patient["age"] + 1)

    # Predict
    prob = model.predict_proba(patient)[0][1]
    threshold = 0.3

    st.subheader("Prediction Result")

    if prob > threshold:
        st.error(f"⚠️ High Stroke Risk (Probability: {prob:.2f})")
    else:
        st.success(f"✅ Low Stroke Risk (Probability: {prob:.2f})")

    # -----------------------------
    # SHAP Explanation
    # -----------------------------
    st.subheader("🔍 SHAP Explanation")

    patient_transformed = preprocessor.transform(patient)

    patient_df = pd.DataFrame(
        patient_transformed,
        columns=feature_names
    )

    # Use background data from training distribution approximation
    explainer = shap.TreeExplainer(classifier)

    shap_values = explainer.shap_values(patient_df)

    fig, ax = plt.subplots()
    shap.waterfall_plot(
        shap.Explanation(
            values=shap_values[0],
            base_values=explainer.expected_value,
            data=patient_df.iloc[0],
            feature_names=feature_names
        ),
        show=False
    )

    st.pyplot(fig)