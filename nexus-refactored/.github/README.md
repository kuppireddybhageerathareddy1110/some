# NEXUS GitHub Configuration

[![CI/CD](https://img.shields.io/badge/CI/CD-GitHub_Actions-blue.svg)](https://github.com/features/actions)
[![Testing](https://img.shields.io/badge/Testing-pytest-green.svg)](https://pytest.org/)
[![Docker](https://img.shields.io/badge/Docker-Ready-blue.svg)](https://www.docker.com/)

GitHub-specific configuration for NEXUS, including CI/CD pipelines, issue templates, and automation workflows.

## 🤖 GitHub Actions Workflows

### Available Pipelines

#### 🔬 Testing Pipeline (`tests.yml`)
Automated testing and quality assurance pipeline that runs on every push and pull request.

**Triggers:**
- Push to `main` branch
- Pull requests to `main` branch
- Manual workflow dispatch

**Jobs:**
- **test-backend**: Python backend testing
  - Setup Python environment
  - Install dependencies
  - Run pytest with coverage
  - Upload coverage reports
- **test-frontend**: React frontend testing
  - Setup Node.js environment
  - Install dependencies
  - Run build verification
  - Lint and format check
- **security-scan**: Security vulnerability scanning
  - Dependency vulnerability checks
  - Code security analysis

**Coverage Reports:**
- pytest-cov generates HTML coverage reports
- Coverage badges updated automatically
- Minimum coverage threshold: 80%

#### 🚀 Deployment Pipeline (`deploy.yml`)
Production deployment pipeline for Docker container releases.

**Triggers:**
- Push tags matching `v*.*.*` pattern
- Manual workflow dispatch for staging

**Jobs:**
- **build**: Multi-platform Docker builds
  - Build backend container
  - Build frontend container
  - Run container health checks
- **test**: Integration testing
  - Deploy to staging environment
  - Run API integration tests
  - Run end-to-end tests
- **deploy**: Production deployment
  - Push images to container registry
  - Update Kubernetes deployments
  - Run production health checks

## 📋 Issue Templates

### Bug Report Template
```
## Bug Description
Brief description of the issue

## Steps to Reproduce
1. Step 1
2. Step 2
3. Expected behavior
4. Actual behavior

## Environment
- OS: [e.g., Windows 10]
- Python Version: [e.g., 3.8.0]
- NEXUS Version: [e.g., 2.0.0]

## Additional Context
Screenshots, logs, or other relevant information
```

### Feature Request Template
```
## Feature Summary
Brief description of the requested feature

## Problem Statement
What problem does this solve?

## Proposed Solution
Detailed description of the proposed implementation

## Alternatives Considered
Other solutions or workarounds considered

## Additional Context
Mockups, examples, or related issues
```

### Documentation Template
```
## Documentation Update
What documentation needs to be updated?

## Current State
What's currently documented (or missing)?

## Proposed Changes
What changes are needed?

## Additional Context
Links to related issues or PRs
```

## 🔧 Workflow Configuration

### Branch Protection Rules
```yaml
# Required for main branch
required_status_checks:
  - test-backend
  - test-frontend
  - security-scan

required_pull_request_reviews:
  required_approving_review_count: 1

restrictions: []
```

### CodeQL Configuration
```yaml
# .github/codeql-config.yml
paths-ignore:
  - '**/node_modules/**'
  - '**/venv/**'
  - '**/dist/**'
  - '**/build/**'
```

## 📊 CI/CD Metrics

### Pipeline Performance
- **Average Build Time**: < 5 minutes
- **Test Coverage**: > 80%
- **Success Rate**: > 95%

### Quality Gates
- ✅ All tests pass
- ✅ Code coverage > 80%
- ✅ No critical security vulnerabilities
- ✅ Code formatting checks pass
- ✅ Type checking passes

## 🚀 Deployment Strategy

### Environments
- **Development**: Auto-deploy on push to `develop`
- **Staging**: Auto-deploy on push to `main`
- **Production**: Manual deploy on version tags

### Container Registry
```yaml
# Docker Hub or GitHub Container Registry
image: ghcr.io/yourusername/nexus
tags:
  - latest
  - v{{ version }}
  - sha-{{ commit }}
```

### Kubernetes Deployment
```yaml
# k8s deployment configuration
apiVersion: apps/v1
kind: Deployment
metadata:
  name: nexus-backend
spec:
  replicas: 3
  selector:
    matchLabels:
      app: nexus-backend
  template:
    spec:
      containers:
      - name: nexus
        image: nexus-backend:latest
        ports:
        - containerPort: 8000
```

## 🔐 Security

### Secret Management
```yaml
# Required GitHub Secrets
- DOCKER_HUB_TOKEN
- GCP_SA_KEY (for GKE deployment)
- SENTRY_DSN (error tracking)
- CODECOV_TOKEN (coverage reporting)
```

### Security Scanning
- **Dependabot**: Automated dependency updates
- **CodeQL**: Static code analysis
- **Trivy**: Container vulnerability scanning
- **Snyk**: Dependency vulnerability checks

## 📈 Monitoring & Analytics

### Pipeline Analytics
- Build success/failure rates
- Average execution times
- Test failure patterns
- Coverage trends over time

### Integration Metrics
- API response times
- Error rates
- User adoption metrics
- Performance benchmarks

## 🤝 Contributing

### Workflow Guidelines
1. Create feature branch from `develop`
2. Make changes and write tests
3. Ensure CI passes locally
4. Create pull request to `main`
5. Wait for CI and code review
6. Merge after approval

### Commit Conventions
```bash
# Use conventional commits
feat: add new agent type
fix: resolve API timeout issue
docs: update deployment guide
test: add integration tests
refactor: optimize token usage
```

### Pull Request Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests added/updated
- [ ] Integration tests pass
- [ ] Manual testing completed

## Checklist
- [ ] Code follows style guidelines
- [ ] Documentation updated
- [ ] Tests pass locally
- [ ] No breaking changes
```

## 📞 Support

### Common Issues
- **Pipeline Failures**: Check workflow logs and error messages
- **Test Timeouts**: Review test performance and optimize slow tests
- **Build Failures**: Verify dependency versions and environment setup

### Getting Help
- Check [GitHub Actions documentation](https://docs.github.com/en/actions)
- Review workflow files for configuration details
- Create issue for pipeline problems

## 🔄 Future Enhancements

### Planned Improvements
- **Multi-platform builds**: ARM64 and x86_64 support
- **Performance testing**: Automated performance regression tests
- **Load testing**: Integration with load testing tools
- **Canary deployments**: Gradual rollout strategies
- **Rollback automation**: Automated failure recovery

### Advanced Features
- **Matrix builds**: Test multiple Python/Node versions
- **Parallel execution**: Faster pipeline runs
- **Artifact management**: Build artifact storage and retrieval
- **Environment promotion**: Automated environment progression

---

**GitHub configuration maintained by the NEXUS team** ⚙️