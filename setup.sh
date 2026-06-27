#!/bin/bash
# Setup script for Agentic RAG System

echo "=========================================="
echo "  Agentic RAG System - Setup Script"
echo "=========================================="
echo ""

# Backend setup
echo "[1/5] Setting up backend..."
cd backend

# Create virtual environment
if [ ! -d "project_env" ]; then
    echo "Creating Python virtual environment..."
    python -m venv project_env
fi

# Activate virtual environment
source project_env/Scripts/activate 2>/dev/null || source project_env/bin/activate

# Install dependencies
echo "Installing Python dependencies..."
pip install --upgrade pip
pip install -r requirements.txt

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo ""
    echo "⚠️  IMPORTANT: Edit .env and add your GROQ_API_KEY!"
    echo "   You can get a free key from https://console.groq.com"
fi

# Create logs directory
mkdir -p logs

# Run migrations
echo "Running database migrations..."
python manage.py migrate

echo "✓ Backend setup complete!"
echo ""

# Frontend setup
echo "[2/5] Setting up frontend..."
cd ../frontend

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
    echo "Creating frontend .env file..."
    cp .env.example .env
fi

# Install dependencies
echo "Installing Node.js dependencies..."
npm install

echo "✓ Frontend setup complete!"
echo ""

echo "=========================================="
echo "  Setup Complete!"
echo "=========================================="
echo ""
echo "Next steps:"
echo ""
echo "1. Configure backend:"
echo "   - Edit backend/.env and add GROQ_API_KEY"
echo ""
echo "2. Start backend (from backend directory):"
echo "   source project_env/bin/activate  # or Scripts/activate on Windows"
echo "   python manage.py runserver"
echo ""
echo "3. Start frontend (from frontend directory in another terminal):"
echo "   npm run dev"
echo ""
echo "4. Open browser:"
echo "   http://localhost:5173"
echo ""
