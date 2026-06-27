# Architecture

## Project

- Name: $(@{Name=SmartMart; Directories=System.Object[]; Markers=System.Object[]}.Name)
- Source path: $Root
- Published as a standalone branch in kuppireddybhageerathareddy1110/some.

## Layout

- .github
- backend
- backend_fastapi
- frontend

## Technology Signals

- backend\Dockerfile
- backend\pom.xml
- backend_fastapi\main.py
- backend_fastapi\requirements.txt
- docker-compose.yml
- frontend\Dockerfile
- frontend\package.json
- frontend\vite.config.js

## Operational Notes

- Runtime secrets remain local in .env files and are not pushed.
- Generated dependency folders and build artifacts are excluded.
- Restore dependencies from the package manifests listed in packages.md.
