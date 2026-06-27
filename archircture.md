# Architecture

## Project

- Name: $(@{Name=greatthing; Directories=System.Object[]; Markers=System.Object[]}.Name)
- Source path: $Root
- Published as a standalone branch in kuppireddybhageerathareddy1110/some.

## Layout

- agentic-research-assistant
- caveman-main
- nexus
- nexus-refactored

## Technology Signals

- agentic-research-assistant\requirements.txt
- caveman-main\benchmarks\requirements.txt
- caveman-main\hooks\package.json
- nexus\requirements.txt
- nexus-refactored\backend\api\main.py
- nexus-refactored\backend\cli\main.py
- nexus-refactored\backend\Dockerfile
- nexus-refactored\backend\requirements.txt
- nexus-refactored\docker-compose.yml
- nexus-refactored\frontend\Dockerfile
- nexus-refactored\frontend\package.json
- nexus-refactored\frontend\vite.config.js
- nexus-refactored\package.json

## Operational Notes

- Runtime secrets remain local in .env files and are not pushed.
- Generated dependency folders and build artifacts are excluded.
- Restore dependencies from the package manifests listed in packages.md.
