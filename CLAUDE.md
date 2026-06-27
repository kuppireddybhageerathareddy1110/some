# CLAUDE.md - enterprise_decision_intelligence

This is an Enterprise Decision Intelligence system. It includes analytics processors, machine learning models, and an interactive data dashboard, served via a FastAPI REST API.

## Tech Stack & Architecture
- **Language**: Python 3.10+
- **API Framework**: FastAPI / Uvicorn (located under `app/api` and initialized in `app/main.py`)
- **App Layout**:
  - `app/api/`: REST endpoints and route handlers.
  - `app/analytics/`: Data aggregation and analytics engines.
  - `app/ml/`: Predictive models and intelligence heuristics.
  - `app/dashboard/`: UI integrations and views.
  - `app/data/`: Data management and pipeline modules.

---

## Quick Start Commands

### 1. Run the Application
Launch the backend server locally with reload enabled:
```bash
# Activate virtual environment
edi_env\Scripts\activate   # Windows
source edi_env/bin/activate # Unix

# Run the dev server
python run.py
```
- Or run directly: `uvicorn app.main:app --reload`
- Swagger UI will be available at `http://localhost:8000/docs`

---

## Code Guidelines & Conventions
- **Project Imports**: All internal references must import from `app` prefix (e.g., `from app.config import settings` or `from app.analytics.engine import process_metrics`).
- **Python Conventions**: Use standard PEP-8 style. Use standard type annotations.
- **REST Endpoints**: Group endpoints under APIRouters inside `app/api/` and include them in the root application in `app/main.py`.
