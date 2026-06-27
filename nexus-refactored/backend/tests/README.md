# NEXUS Backend Tests

[![Testing](https://img.shields.io/badge/Testing-pytest-green.svg)](https://pytest.org/)
[![Coverage](https://img.shields.io/badge/Coverage-63%25-yellow.svg)](https://pytest-cov.readthedocs.io/)
[![Python](https://img.shields.io/badge/Python-3.8+-blue.svg)](https://www.python.org/)

Comprehensive test suite for the NEXUS backend, ensuring code quality, reliability, and preventing regressions.

## 📊 Test Overview

### Test Statistics
- **Total Tests**: 47 test cases
- **Test Files**: 4 modules
- **Code Coverage**: 63% overall
- **Critical Coverage**: 100% for core modules
- **Test Framework**: pytest with pytest-cov

### Coverage Breakdown
```
nexus/utils/config.py            100% ✅  (Configuration & tracing)
nexus/__init__.py                100% ✅  (Package exports)
nexus/agents/implementations.py   96%  ✅  (Agent implementations)
nexus/utils/templates.py          92%  ✅  (Prompt templates)
nexus/providers/base.py           91%  ✅  (Provider factory)
nexus/agents/base.py              36%  ⚠️   (Execute methods - API dependent)
nexus/providers/implementations.py 27%  ⚠️   (API calls - mocked)
TOTAL: 63% (361 statements tested)
```

## 🗂️ Test Structure

```
tests/
├── __init__.py              # Test package initialization
├── test_agents.py           # Agent system tests (9 tests)
├── test_config.py           # Configuration tests (10 tests)
├── test_providers.py        # Provider tests (13 tests)
└── test_templates.py        # Template tests (15 tests)
```

## 🧪 Test Categories

### Agent Tests (`test_agents.py`)
Tests for the agent system including base class and implementations.

**Test Classes:**
- `TestAgentBase`: Base agent functionality
- `TestResearchAgent`: Research agent specific features
- `TestAnalysisAgent`: Analysis agent capabilities
- `TestCompressionAgent`: Compression agent functions

**Key Tests:**
```python
def test_agent_initialization():
    """Test agent creation with valid config"""
    config = ExecutionConfig(provider="groq")
    agent = ResearchAgent(config)
    assert agent.config.provider == "groq"

def test_execution_history():
    """Test execution history tracking"""
    agent = ResearchAgent()
    agent.run("test topic")
    assert len(agent.execution_history) > 0
```

### Configuration Tests (`test_config.py`)
Tests for configuration management and execution tracing.

**Test Classes:**
- `TestExecutionConfig`: Configuration validation
- `TestExecutionTrace`: Trace record creation
- `TestTraceCollector`: Metrics aggregation

**Key Tests:**
```python
def test_execution_config():
    """Test configuration with valid parameters"""
    config = ExecutionConfig(
        provider="groq",
        temperature=0.7,
        caveman_mode=True
    )
    assert config.provider == "groq"
    assert config.temperature == 0.7

def test_invalid_provider():
    """Test invalid provider raises error"""
    with pytest.raises(ValueError, match="Unknown provider"):
        ExecutionConfig(provider="invalid")
```

### Provider Tests (`test_providers.py`)
Tests for LLM provider system and factory pattern.

**Test Classes:**
- `TestProviderFactory`: Provider creation and listing
- `TestGroqProvider`: Groq provider functionality
- `TestAnthropicProvider`: Anthropic provider features
- `TestOpenAIProvider`: OpenAI provider capabilities
- `TestLLMProviderBase`: Base provider interface

**Key Tests:**
```python
def test_provider_factory():
    """Test provider factory creation"""
    config = ExecutionConfig(provider="groq")
    provider = ProviderFactory.create(config)
    assert isinstance(provider, GroqProvider)

def test_list_providers():
    """Test available providers listing"""
    providers = ProviderFactory.list_providers()
    assert "groq" in providers
    assert "anthropic" in providers
    assert "openai" in providers
```

### Template Tests (`test_templates.py`)
Tests for prompt templates and caveman mode optimization.

**Test Classes:**
- `TestPromptTemplate`: Template functionality

**Key Tests:**
```python
def test_caveman_prompt_reduction():
    """Test caveman mode reduces token usage"""
    verbose = "Please explain your reasoning step by step. In conclusion, I would like to point out that the fact that this is important cannot be overstated."
    caveman = PromptTemplate.caveman_prompt(verbose)
    assert len(caveman) < len(verbose)

def test_research_prompt_caveman():
    """Test research prompt generation"""
    prompt = PromptTemplate.research_prompt_caveman()
    assert "Analyze:" in prompt
    assert "Steps:" in prompt
```

## 🚀 Running Tests

### Basic Test Execution
```bash
# Run all tests
python -m pytest tests/

# Run with verbose output
python -m pytest tests/ -v

# Run specific test file
python -m pytest tests/test_agents.py -v

# Run specific test
python -m pytest tests/test_agents.py::TestAgentBase::test_agent_initialization -v
```

### Coverage Reports
```bash
# Generate coverage report
python -m pytest tests/ --cov=nexus --cov-report=html

# Terminal coverage report
python -m pytest tests/ --cov=nexus --cov-report=term-missing

# XML coverage for CI/CD
python -m pytest tests/ --cov=nexus --cov-report=xml
```

### Test Filtering
```bash
# Run tests matching pattern
python -m pytest tests/ -k "agent"

# Run tests by marker
python -m pytest tests/ -m "slow"  # Requires marker definition

# Skip slow tests
python -m pytest tests/ -m "not slow"
```

## 🛠️ Test Configuration

### pytest.ini
```ini
[tool:pytest.ini_options]
testpaths = tests
python_files = test_*.py
python_classes = Test*
python_functions = test_*
addopts = -v --tb=short --strict-markers
markers =
    slow: marks tests as slow (deselect with '-m "not slow"')
    integration: marks tests as integration tests
    unit: marks tests as unit tests
```

### Coverage Configuration
```ini
[coverage:run]
source = nexus
omit =
    */tests/*
    */venv/*
    */__pycache__/*

[coverage:report]
exclude_lines =
    pragma: no cover
    def __repr__
    raise AssertionError
    raise NotImplementedError
```

## 🧱 Test Utilities

### Fixtures
```python
import pytest
from nexus import ExecutionConfig

@pytest.fixture
def sample_config():
    """Sample execution configuration"""
    return ExecutionConfig(
        provider="groq",
        caveman_mode=True,
        temperature=0.7
    )

@pytest.fixture
def mock_provider():
    """Mock LLM provider for testing"""
    class MockProvider:
        def complete(self, prompt):
            return f"Mock response to: {prompt[:50]}..."
    return MockProvider()
```

### Mocking Strategy
```python
from unittest.mock import Mock, patch

def test_agent_with_mock():
    """Test agent with mocked provider"""
    with patch('nexus.providers.implementations.GroqProvider') as mock_provider:
        mock_provider.return_value.complete.return_value = "Mocked response"

        agent = ResearchAgent()
        result = agent.run("test topic")

        assert "Mocked response" in result.data
```

## 📈 Test Quality Metrics

### Code Coverage Goals
- **Overall Target**: > 80%
- **Critical Modules**: > 90%
- **API Endpoints**: 100%
- **Configuration**: 100%

### Test Quality Checks
- ✅ **Isolation**: Tests don't depend on external services
- ✅ **Mocking**: API calls properly mocked
- ✅ **Assertions**: Clear, meaningful assertions
- ✅ **Naming**: Descriptive test names
- ✅ **Documentation**: Docstrings for complex tests

## 🔧 Development Workflow

### Writing New Tests
1. **Identify Test Subject**: What functionality to test
2. **Create Test File**: Add to appropriate test module
3. **Write Test Cases**: Cover happy path and edge cases
4. **Add Fixtures**: Create reusable test data
5. **Mock Dependencies**: Isolate unit under test
6. **Run Tests**: Verify all tests pass
7. **Check Coverage**: Ensure adequate coverage

### Test-Driven Development
```python
# 1. Write failing test
def test_new_feature():
    feature = NewFeature()
    result = feature.execute()
    assert result.success == True

# 2. Implement feature
class NewFeature:
    def execute(self):
        return {"success": True}

# 3. Test passes
pytest tests/test_new_feature.py
```

## 🚨 Test Failures & Debugging

### Common Issues
- **Import Errors**: Check PYTHONPATH and relative imports
- **Mock Failures**: Verify mock setup and assertions
- **Coverage Issues**: Check source paths and omissions
- **Async Tests**: Use pytest-asyncio for async functions

### Debugging Tools
```python
# Debug test execution
pytest tests/test_agents.py -v -s --pdb

# Profile test performance
pytest tests/ --durations=10

# Generate test report
pytest tests/ --html=report.html
```

## 🔄 CI/CD Integration

### GitHub Actions
```yaml
- name: Run Backend Tests
  run: |
    python -m pytest tests/ --cov=nexus --cov-report=xml

- name: Upload Coverage
  uses: codecov/codecov-action@v3
  with:
    file: ./coverage.xml
```

### Quality Gates
- ✅ All tests pass
- ✅ Coverage > 80%
- ✅ No critical security issues
- ✅ Code formatting passes
- ✅ Type checking passes

## 📊 Test Analytics

### Performance Metrics
- **Average Test Time**: < 0.5 seconds per test
- **Total Suite Time**: < 30 seconds
- **Memory Usage**: < 100MB during execution

### Coverage Trends
- Track coverage over time
- Identify uncovered code paths
- Focus testing efforts on critical paths

## 🤝 Contributing

### Test Standards
- Write tests for all new features
- Maintain > 80% coverage
- Use descriptive test names
- Include docstrings for complex tests
- Mock external dependencies

### Code Review Checklist
- [ ] Tests included for new features
- [ ] Existing tests still pass
- [ ] Coverage maintained or improved
- [ ] Test naming conventions followed
- [ ] Mocking used appropriately

## 📚 Resources

### Testing Documentation
- [pytest Documentation](https://docs.pytest.org/)
- [pytest-cov](https://pytest-cov.readthedocs.io/)
- [unittest.mock](https://docs.python.org/3/library/unittest.mock.html)

### Best Practices
- [Testing Python Applications](https://testdriven.io/blog/testing-python/)
- [Effective Python Testing](https://effectivepythontesting.com/)
- [Google Testing Blog](https://testing.googleblog.com/)

---

**Test suite maintained by the NEXUS team** 🧪