# CLAUDE.md - SmartMart (Dual-Backend Shopping Platform)

SmartMart is a modern multi-service smart shopping platform featuring a choice of two backends (Java Spring Boot vs Python FastAPI) and a responsive React frontend.

## Tech Stack & Architecture
- **Front-End**: React.js / Vite / Sass / SCSS (located in `frontend/`)
- **FastAPI Backend**: Python 3.10+ / FastAPI / SQLite Database (`backend_fastapi/`)
- **Spring Boot Backend**: Java / Spring Boot / Maven (`backend/`)
- **Infrastructure**: Docker & Compose configs (`docker-compose.yml`)

---

## Quick Start Commands

### 1. Python FastAPI Backend Setup
```bash
cd backend_fastapi
# Activate virtual environment
.venv\Scripts\activate   # Windows
source .venv/bin/activate # Unix

# Install packages
pip install -r requirements.txt

# Initial database setup & seeding
python seed_data.py
python create_users.py
python assign_roles.py

# Launch API server
uvicorn main:app --reload --port 8000
```
- API Swagger UI: `http://localhost:8000/docs`
- Database: SQLite `smartmart.db`

### 2. Spring Boot Java Backend Setup
```bash
cd backend
# Build the application
mvn clean install

# Launch Spring Boot app
mvn spring-boot:run
```
- Or run the generated JAR: `java -jar target/smartmart-backend-0.0.1-SNAPSHOT.jar`

### 3. Frontend Setup (React + Vite)
```bash
cd frontend
# Install dependencies
npm install

# Run Vite dev server
npm run dev
```
- Frontend client runs at `http://localhost:5173`

---

## Code Guidelines & Conventions
- **Dual APIs**: Keep the routers and endpoint responses aligned between Spring Boot and FastAPI.
- **Python Style**: Use standard PEP-8. Database interaction uses SQLAlchemy ORM defined in `database.py` and schemas in `schemas.py`.
- **Java Style**: Follow standard Spring Boot patterns (Controller, Service, Repository layers). Use camelCase naming.
- **React Style**: Functional components, hook-based state management, styled with SCSS (`styles.scss`).
