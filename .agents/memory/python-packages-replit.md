---
name: Python packages in Replit
description: How to correctly install Python packages — uv add fails for ML packages due to pyproject.toml source overrides
---

## Rule
Always install Python packages with:
```bash
uv pip install --python .pythonlibs/bin/python <packages>
```

Never use `uv add` (or `installLanguagePackages()` which calls `uv add`) for Python packages that involve ML/AI (e.g. sentence-transformers, torch, chromadb, transformers).

## Why
Replit's `pyproject.toml` has a `[tool.uv.sources]` section that redirects hundreds of ML packages to the PyTorch CPU wheel index for Linux. Many packages (like `sentence-transformers`) don't exist in that index, so `uv add` fails with "no versions found". `uv pip install` bypasses the pyproject.toml source overrides entirely.

## Also
`requires-python` in `pyproject.toml` must be `">=3.12,<3.13"` (not just `">=3.12"`). Without the upper bound, uv tries to resolve for Python 3.13 too, and many ML packages aren't yet on 3.13 — causing unsatisfiable resolution errors.

## How to apply
Any time you need to install Python packages in a Replit project, use `uv pip install` directly. If `installLanguagePackages()` fails, switch to the bash command above.
