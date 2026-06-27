# Packages

## agentic-research-assistant\requirements.txt

``text
anthropic>=0.40.0
rich>=13.0.0
``

## caveman-main\benchmarks\requirements.txt

``text
anthropic>=0.40.0
``

## caveman-main\hooks\package.json

## nexus\requirements.txt

``text
groq>=0.4.1
anthropic>=0.7.1
openai>=1.0.0
rich>=13.0.0
streamlit>=1.28.0
streamlit-option-menu>=0.3.2
plotly>=5.14.0
python-dotenv>=1.0.0
pydantic>=2.0.0
requests>=2.31.0
``

## nexus-refactored\backend\requirements.txt

``text
# NEXUS - Backend Dependencies
# Production
fastapi==0.104.1
uvicorn[standard]==0.24.0
pydantic==2.5.0
click==8.1.7
rich==13.7.0

# LLM Providers
groq==0.4.2
anthropic==0.7.8
openai==1.3.9

# Utilities
python-dotenv==1.0.0
requests==2.31.0

# Development
pytest==7.4.3
pytest-asyncio==0.21.1
Black==23.12.0
flake8==6.1.0
mypy==1.7.1

# Optional: For streaming and WebSocket support
websockets==12.0
aiohttp==3.9.1
``

## nexus-refactored\frontend\package.json

### dependencies
- axios: ^1.6.2
- react: ^18.2.0
- react-dom: ^18.2.0
- react-router-dom: ^6.20.0
- recharts: ^2.10.3

### devDependencies
- @vitejs/plugin-react: ^4.2.1
- autoprefixer: ^10.4.16
- eslint: ^8.55.0
- eslint-plugin-react: ^7.33.2
- postcss: ^8.4.32
- prettier: ^3.1.1
- tailwindcss: ^3.3.6
- vite: ^5.0.8

## nexus-refactored\package.json

### devDependencies
- concurrently: ^8.2.2

