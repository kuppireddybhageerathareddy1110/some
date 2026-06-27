# CLAUDE.md - xai-stroke (Explainable AI Stroke Prediction)

This is an Explainable AI (XAI) clinical decision support application designed to predict patient stroke risk. It features a Streamlit interactive frontend, a scikit-learn classification pipeline, and SHAP waterfall explainers to visualize predictive contributions.

## Tech Stack & Architecture
- **Language**: Python 3.11+
- **Interactive UI**: Streamlit web framework (`app.py`)
- **Machine Learning**: Scikit-Learn (pipeline trained on risk features, loaded from `stroke_model.pkl`)
- **Explainable AI (XAI)**: SHAP (`shap` TreeExplainer and matplotlib waterfall plots)
- **Local virtual environment**: `venv311`

---

## Quick Start Commands

### 1. Pre-requisites & Environment Setup
Ensure the required packages (Streamlit, Scikit-learn, SHAP, Joblib, Matplotlib) are installed:
```bash
# Activate virtual environment
venv311\Scripts\activate   # Windows
source venv311/bin/activate # Unix

# Launch Streamlit local app
streamlit run app.py
```
- The local interface will be active at `http://localhost:8501`.

---

## Model Pipeline & Feature Engineering
1. **Inputs**: Gender, Age, Hypertension, Heart Disease, Ever Married, Work Type, Residence Type, Average Glucose Level, BMI, Smoking Status.
2. **Feature Engineering**: Calculates `age_glucose` (Age × Avg Glucose Level) and `bmi_age_ratio` (BMI / (Age + 1)) before prediction.
3. **SHAP Integration**: Extracts the pipeline `preprocessor` and `classifier`, transforms patient data, runs `shap.TreeExplainer` on the transformed inputs, and outputs a waterfall explanation plot using Matplotlib.

## Code Guidelines & Conventions
- **Streamlit Layout**: Uses modern dual-column layout (`st.columns(2)`) for forms and display metrics.
- **Python Style**: Strict PEP-8 style. Serialized model assets (`stroke_model.pkl`, `feature_names.pkl`) must sit in the root directory.
- **Explainability**: Always pair prediction success/error prompts with active explainability plots (SHAP values) so that clinical decisions are mathematically explained.
