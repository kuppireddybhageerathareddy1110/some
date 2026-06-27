@echo off
REM Setup script for Agentic RAG System (Windows)

echo.
echo ==========================================
echo   Agentic RAG System - Setup Script
echo ==========================================
echo.

REM Backend setup
echo [1/5] Setting up backend...
cd backend

REM Create virtual environment
if not exist "project_env" (
    echo Creating Python virtual environment...
    python -m venv project_env
)

REM Activate virtual environment
call project_env\Scripts\activate.bat

REM Install dependencies
echo Installing Python dependencies...
python -m pip install --upgrade pip
pip install -r requirements.txt

REM Create .env file if it doesn't exist
if not exist ".env" (
    echo Creating .env file...
    copy .env.example .env
    echo.
    echo WARNING: Edit .env and add your GROQ_API_KEY!
    echo You can get a free key from https://console.groq.com
)

REM Create logs directory
if not exist "logs" mkdir logs

REM Run migrations
echo Running database migrations...
python manage.py migrate

echo OK - Backend setup complete!
echo.

REM Frontend setup
echo [2/5] Setting up frontend...
cd ..\frontend

REM Create .env file if it doesn't exist
if not exist ".env" (
    echo Creating frontend .env file...
    copy .env.example .env
)

REM Install dependencies
echo Installing Node.js dependencies...
npm install

echo OK - Frontend setup complete!
echo.

echo ==========================================
echo   Setup Complete!
echo ==========================================
echo.
echo Next steps:
echo.
echo 1. Configure backend:
echo    - Edit backend\.env and add GROQ_API_KEY
echo.
echo 2. Start backend (in Command Prompt):
echo    cd backend
echo    project_env\Scripts\activate.bat
echo    python manage.py runserver
echo.
echo 3. Start frontend (in another Command Prompt):
echo    cd frontend
echo    npm run dev
echo.
echo 4. Open browser:
echo    http://localhost:5173
echo.
pause
