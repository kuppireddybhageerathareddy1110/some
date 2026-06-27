# CLAUDE.md - Project1 (Sentiment Analysis Web App)

This is a Web application for Sentiment Analysis, structured as a Flask backend service with an interactive HTML/JS frontend that communicates via AJAX.

## Tech Stack & Architecture
- **Web Framework**: Python Flask (backend located at `sentimental_analysis/predict/app.py`)
- **Sentiment Model**: Python model loader and predictor (`sentimental_analysis/predict/model.py`)
- **Frontend**: Single-page AJAX app with static scripts (`sentimental_analysis/static/`) and templates (`sentimental_analysis/templates/index.html`)

---

## Quick Start Commands

### 1. Flask Development Server
To launch the sentiment analysis local server:
```bash
cd sentimental_analysis/predict

# Install dependencies (requires flask, numpy/pandas/scikit-learn or whatever ML lib model.py imports)
pip install flask

# Run the Flask app
python app.py
```
- App will run on `http://127.0.0.1:5000/`

---

## Code Guidelines & Conventions
- **Routing**: The application exposes `/` for the main index page and a JSON POST endpoint `/predict` that processes reviews.
- **Python Style**: Use standard PEP-8 style. Sentiment predictions are calculated in `model.py` using `predict_sentiment(review)`.
- **API Formats**:
  - Request: `POST /predict` with payload `{ "review": "Input text here" }`
  - Response: `{ "review": "Input text here", "predictions": ... }`
- **Static Assets**:
  - HTML templates: `sentimental_analysis/templates/`
  - Stylesheets and client-side JavaScript: `sentimental_analysis/static/`
