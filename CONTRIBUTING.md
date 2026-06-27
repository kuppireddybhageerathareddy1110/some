# Contributing to Agentic RAG System

Thank you for your interest in contributing! This document provides guidelines for contributing.

## Development Setup

### Backend Development

```bash
cd backend

# Create and activate virtual environment
python -m venv project_env
source project_env/Scripts/activate  # Windows
source project_env/bin/activate      # macOS/Linux

# Install dependencies
pip install -r requirements.txt

# Create .env file with your Groq API key
cp .env.example .env

# Run migrations
python manage.py migrate

# Start development server
python manage.py runserver
```

### Frontend Development

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

## Code Style

### Backend (Python)
- Follow PEP 8 guidelines
- Use meaningful variable and function names
- Add docstrings to functions and classes
- Maximum line length: 100 characters
- Format code with `black` (if installed)

### Frontend (Vue/JavaScript)
- Use camelCase for variables and functions
- Use PascalCase for components
- Add comments for complex logic
- Use semicolons consistently
- Maximum line length: 100 characters

## Commit Messages

Use clear, descriptive commit messages:

```
feat: Add feature description
fix: Fix bug description
docs: Update documentation
style: Code style changes
refactor: Refactor without changing functionality
test: Add or update tests
```

## Testing

### Backend
```bash
cd backend
python manage.py test core_api
```

### Frontend
```bash
cd frontend
npm run build
```

## Pull Request Process

1. Create a feature branch: `git checkout -b feature/your-feature-name`
2. Make your changes
3. Test thoroughly
4. Commit with clear messages
5. Push to your fork
6. Create a Pull Request with a clear description

## Bug Reports

Include:
- Description of the bug
- Steps to reproduce
- Expected behavior
- Actual behavior
- Environment details (OS, Python/Node version, etc.)
- Relevant logs or error messages

## Feature Requests

Include:
- Clear description of the feature
- Use case and benefit
- Proposed implementation (if any)
- Any alternatives considered

## Areas for Contribution

- Bug fixes
- Performance improvements
- Documentation improvements
- Test coverage
- UI/UX improvements
- New features (discuss in an issue first)

## Performance Considerations

- Minimize API calls
- Use efficient vector operations
- Cache results when appropriate
- Avoid blocking operations
- Optimize database queries

## Security

- Validate all user inputs
- Sanitize file uploads
- Don't commit secrets to git
- Use environment variables for configuration
- Follow OWASP guidelines

## Questions?

Create an issue or open a discussion for questions!

Thank you for contributing! 🎉
