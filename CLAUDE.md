# CLAUDE.md - recommendation-engine (ML Recommendation System)

This is a Machine Learning Recommendation System. It includes a quantitative recommendation engine (collaborative filtering/content-based recommendations built with scikit-learn), a FastAPI Python backend, and a React Vite frontend.

## Tech Stack & Architecture
- **Recommendation Backend**: Python 3.10+ / FastAPI / Uvicorn (located in `app/main.py`)
- **ML & Data Processing**: Scikit-Learn, pandas, numpy (models in `app/models/`, core matching in `app/services/`)
- **Client Frontend**: React.js / Vite / Tailwind CSS / ESLint (in `recommendation-frontend/`)

---

## Quick Start Commands

### 1. Run the Backend API (FastAPI)
```bash
# Activate virtual environment
venv\Scripts\activate   # Windows
source venv/bin/activate # Unix

# Install backend packages
pip install -r requirements.txt

# Start Dev Server
uvicorn app.main:app --reload --port 8000
```
- Or run the bash launcher: `./run.sh`
- API Swagger Docs: `http://localhost:8000/docs`

### 2. Run the Frontend (React + Vite)
```bash
cd recommendation-frontend
# Install npm dependencies
npm install

# Start Vite dev server
npm run dev
```
- Access the frontend app at `http://localhost:5173`

---

## Code Style & Guidelines
- **Python Style**: standard PEP-8 style. Use explicit type hints. API endpoint definitions must reside under `app/` and leverage pydantic models (`app/schemas/`) for query/response payloads.
- **Frontend Style**: Functional React components, ES6 imports, code linting with ESLint configs defined in `eslint.config.js`.
- **API Formats**: Frontend uses `axios` to post interaction profiles and fetch candidate recommendations from backend endpoints.
