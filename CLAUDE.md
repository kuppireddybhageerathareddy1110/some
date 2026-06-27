# CLAUDE.md - NSL (Intrusion Detection System)

This project is a Machine Learning-driven Intrusion Detection System (IDS) based on the NSL-KDD dataset. It consists of a FastAPI backend, a React+Vite frontend, and offline scikit-learn training scripts.

## Tech Stack & Architecture
- **Backend**: Python 3.10+ / FastAPI (REST API in `backend/main.py`)
- **Frontend**: React.js / Vite / JavaScript (in `frontend/`)
- **Machine Learning**: Scikit-Learn (Random Forest, Decision Trees, or similar classifier pipeline), pandas, numpy, joblib (model serialized as `ids_model.pkl` and `ids_multiclass_model.pkl`).
- **Data Source**: NSL-KDD CSV files (`KDDTrain+.csv`, `KDDTest+.csv`, `NSL_KDD.csv`).

---

## Quick Start Commands

### 1. Model Training (Offline)
To re-train or inspect the ML classifier models:
```bash
# From project root
python ids_model.py
```

### 2. Backend Server (FastAPI)
```bash
cd backend
# Activate virtual environment
venv\Scripts\activate   # Windows
source venv/bin/activate # Unix

# Install dependencies
pip install -r requirements.txt

# Start Dev Server
uvicorn main:app --reload --port 8000
```
- API endpoint will be available at `http://localhost:8000`
- API documentation at `http://localhost:8000/docs`

### 3. Frontend Dev (React + Vite)
```bash
cd frontend
# Install packages
npm install

# Run dev server
npm run dev
```
- Client interface will be available at the address shown in terminal (typically `http://localhost:5173`)

---

## Code Guidelines & Conventions
- **Python**: Follow standard PEP-8 style. Use explicit type hinting for FastAPI path/query parameters. Serialized assets (`.pkl`) should reside in `backend/` or root directory.
- **JavaScript (React)**: Use functional components with hooks. Use modern JS imports (ES6+). Follow ESLint rules configured in `eslint.config.js`.
- **API Communication**: The frontend uses `axios` to send network intrusion feature vectors to `http://localhost:8000/predict` and displays binary or multiclass classification results.
