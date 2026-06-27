# CLAUDE.md - ai-doc-platform (AI Document Platform)

ai-doc-platform is an AI-powered document generation and management suite. It features a FastAPI Python backend connecting to LLMs and exporting files in `.docx` and `.pptx` formats, coupled with a React frontend built on Vite.

## Tech Stack & Architecture
- **Backend API**: Python 3.10+ / FastAPI / SQLite (located in `backend/app/main.py`)
- **Database ORM**: SQLAlchemy (defined in `backend/app/database.py`, models in `backend/app/models.py`)
- **Document Exporters**: custom converters using `python-docx` (`docx_export.py`) and `python-pptx` (`pptx_export.py`)
- **LLM Integration**: OpenAI/Anthropic/custom models (`backend/app/llm.py`)
- **Frontend client**: React.js / Vite / Tailwind CSS (located in `frontend/`)

---

## Quick Start Commands

### 1. Backend Server Setup (FastAPI)
```bash
cd backend
# Activate virtual environment
ai_env\Scripts\activate   # Windows
source ai_env/bin/activate # Unix

# Install backend dependencies
pip install -r requirements.txt

# Run backend API server
uvicorn app.main:app --reload --port 8000
```
- API endpoint will be available at `http://localhost:8000`
- API documentation at `http://localhost:8000/docs`

### 2. Frontend Development (React + Vite)
```bash
cd frontend
# Install node packages
npm install

# Run Vite dev server
npm run dev
```
- Client runs at `http://localhost:5173`

### 3. Run Backend Integration Tests
```bash
cd backend
# Activate environment and run testing scripts
python test_models.py
python test_db.py
python test_generation.py
```

---

## Code Style & Guidelines
- **Python**: Follow standard PEP-8 style. Use type hint definitions. API routers must use pydantic validation schemas (`schemas.py`).
- **React**: Modern functional components, styled via Tailwind utility classes, code formatted via ESLint settings in `eslint.config.js`.
- **Exporters**: Any additions to document export logic must be properly isolated in `docx_export.py` and `pptx_export.py`.
