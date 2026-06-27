# Contributing to NEXUS

Thank you for your interest in contributing to NEXUS! We welcome contributions from the community.

## Code of Conduct

We are committed to fostering a welcoming community. All contributors are expected to adhere to our Code of Conduct. Please treat everyone with respect.

## How to Contribute

### 1. Report Bugs

Before creating a bug report:
- Check the issue tracker to ensure the bug hasn't been reported
- Provide specific details about what you were doing when the bug occurred
- Include screenshots or error messages if relevant

**To report a bug:**
1. Go to [Issues](https://github.com/yourusername/nexus/issues)
2. Click "New Issue"
3. Use the bug report template
4. Click "Submit"

### 2. Suggest Enhancements

We're always looking for ways to improve NEXUS. Enhancement suggestions are tracked as GitHub issues.

**To suggest an enhancement:**
1. Go to [Issues](https://github.com/yourusername/nexus/issues)
2. Click "New Issue"
3. Use the feature request template
4. Click "Submit"

### 3. Submit Pull Requests

#### Before You Start
1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR-USERNAME/nexus.git`
3. Create a new branch: `git checkout -b feature/your-feature-name`
4. Create a virtual environment: `python -m venv venv`
5. Activate it: `source venv/bin/activate` (or `venv\Scripts\activate` on Windows)
6. Install dependencies: `pip install -r backend/requirements.txt`

#### Making Changes

1. **Follow code style**
   - Use Black for Python formatting: `black backend/nexus`
   - Follow PEP 8 guidelines
   - Use type hints for functions
   - Keep functions small and focused

2. **Write tests**
   - Add tests for new features
   - Run tests: `pytest backend/tests -v`
   - Maintain >80% code coverage

3. **Update documentation**
   - Update README.md if applicable
   - Add docstrings to all functions
   - Update examples if necessary

4. **Commit your changes**
   - Use clear commit messages
   - Format: `type: description`
   - Types: feat, fix, docs, style, refactor, test, chore
   - Example: `feat: add streaming support for all agents`

5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Describe your changes in the PR description
   - Link any related issues

#### PR Guidelines

- Title: Short and descriptive
- Description: Explain what changed and why
- Link issues: Reference related issues
- Screenshots: Include for UI changes
- Status: Mark as draft if still in progress

### 4. Documentation

Help is always appreciated for documentation:
- Fix typos or clarify existing docs
- Add examples for common use cases
- Improve API documentation
- Create tutorials

## Development Workflow

### Project Structure

```
nexus/
├── backend/               # Python backend
│   ├── nexus/            # Main package
│   ├── tests/            # Tests
│   └── ...
├── frontend/             # React frontend
│   ├── src/
│   └── ...
└── docs/                 # Documentation
```

### Commands

```bash
# Backend
cd backend
pip install -r requirements.txt
python -m uvicorn nexus.api.main:app --reload  # Run API
python -m pytest                                # Run tests
black nexus                                     # Format code
flake8 nexus                                    # Lint code

# Frontend
cd frontend
npm install
npm run dev                                     # Run dev server
npm run build                                   # Build for prod
npm run lint                                    # Lint code
npm run format                                  # Format code
```

### Testing Requirements

- All new features must have tests
- All bug fixes should include regression tests
- Minimum 80% code coverage
- Tests must pass on Python 3.8+

### Documentation Standards

- Docstrings for all public functions
- Type hints for function parameters and returns
- Examples in docstrings for complex functions
- README updates for new features

## Release Process

1. Update version numbers
2. Update CHANGELOG.md
3. Create release PR
4. After merge, create GitHub release
5. Docker images automatically build and push

## Code Review

All submissions require review. Reviewers will:
- Check code quality
- Verify tests pass
- Ensure documentation is clear
- Confirm adherence to guidelines

## Questions?

- Check the [FAQ](docs/FAQ.md)
- Open a [discussion](https://github.com/yourusername/nexus/discussions)
- Email: support@nexus-ai.dev

## License

By contributing to NEXUS, you agree that your contributions will be licensed under its MIT License.

---

Happy contributing! 🚀
