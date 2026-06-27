# CLAUDE.md - sentiment-analysis-app

This is a full-stack Sentiment Analysis platform featuring a Flask Python backend (processing nltk sentiment scoring) and an interactive React frontend dashboard utilizing Chart.js to visualize sentiment statistics.

## Tech Stack & Architecture
- **Backend API**: Python 3.10+ / Flask / CORS (located in `backend/app.py`)
- **Natural Language Processing**: NLTK (Natural Language Toolkit for tokenization, sentiment scoring)
- **Frontend Dashboard**: React.js / Create React App / Chart.js / Axios (located in `frontend/`)

---

## Quick Start Commands

### 1. Run the Backend API (Flask)
```bash
cd backend
# Activate virtual environment
venv\Scripts\activate   # Windows
source venv/bin/activate # Unix

# Install packages
pip install -r requirements.txt

# Run the Flask server
python app.py
```
- Server will run at `http://127.0.0.1:5000`

### 2. Run the Frontend (React Client)
```bash
cd frontend
# Install package dependencies
npm install

# Start the dev client
npm start
```
- Client runs at `http://localhost:3000`

---

## Code Style & Guidelines
- **Python Style**: Standard PEP-8 conventions. API endpoints should be set up inside `backend/app.py` and return explicit JSON objects with error checking.
- **Frontend Style**: Component structure under `src/components/`, data fetching via `axios`, and interactive sentiment graphs built with `react-chartjs-2`.
- **API Interaction**: Frontend calls `/analyze` (or respective paths) with a payload of target phrases/documents, receiving polarity scores (positive, neutral, negative) to map onto the charts.
