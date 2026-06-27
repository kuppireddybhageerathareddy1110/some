# CLAUDE.md - financial-risk-analytics-platform

This is a full-stack platform for financial risk analysis, featuring quantitative engines, algorithmic stress tests, risk dashboards, and a FastAPI Python backend coupled with a React Vite client.

## Tech Stack & Architecture
- **Backend API**: Python 3.10+ / FastAPI / Uvicorn (under `backend/app/`)
- **Database Migrations**: Alembic (migrations under `backend/alembic/`)
- **Database ORM**: SQLAlchemy (models under `backend/models/`)
- **Frontend Client**: React.js / Vite / JavaScript (under `frontend/`)

---

## Quick Start Commands

### 1. Run the Backend (FastAPI)
```bash
cd backend
# Activate virtual environment
venv\Scripts\activate   # Windows
source venv/bin/activate # Unix

# Install packages
pip install -r requirements.txt

# Run migrations (if applicable)
alembic upgrade head

# Start API server
uvicorn app.main:app --reload --port 8000
```
- API Swagger Docs: `http://localhost:8000/docs`

### 2. Run the Frontend (React + Vite)
```bash
cd frontend
# Install dependencies
npm install

# Start development client
npm run dev
```
- Client runs at `http://localhost:5173`

---

## Code Style & Conventions
- **Migrations**: Always perform database modifications using Alembic migrations: `alembic revision --autogenerate -m "description"` followed by `alembic upgrade head`.
- **Python Conventions**: Use strict PEP-8. All route request/response models must be declared in Pydantic schemas.
- **Frontend Code**: Clean functional components, ES6 imports, and configurations in `eslint.config.js`. Use `axios` for communicating with the backend API.
