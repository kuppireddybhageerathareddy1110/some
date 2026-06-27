# Architecture

## Project

- Name: $(@{Name=new-rag; Directories=System.Object[]; Markers=System.Object[]}.Name)
- Source path: $Root
- Published as a standalone branch in kuppireddybhageerathareddy1110/some.

## Layout

- .agents
- artifacts
- attached_assets
- docs
- k8s
- lib
- scripts
- skills

## Technology Signals

- artifacts\api-server\package.json
- artifacts\mockup-sandbox\package.json
- artifacts\mockup-sandbox\vite.config.ts
- artifacts\rag-api\main.py
- artifacts\rag-api\requirements.txt
- artifacts\rag-chatbot\package.json
- artifacts\rag-chatbot\vite.config.ts
- docker-compose.yml
- Dockerfile
- lib\api-client-react\package.json
- lib\api-spec\package.json
- lib\api-zod\package.json
- lib\db\package.json
- main.py
- package.json
- pyproject.toml
- scripts\package.json

## Operational Notes

- Runtime secrets remain local in .env files and are not pushed.
- Generated dependency folders and build artifacts are excluded.
- Restore dependencies from the package manifests listed in packages.md.
