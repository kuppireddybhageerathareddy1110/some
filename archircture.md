# Architecture

## Project

- Name: $(@{Name=fastapi-workflow-engine; Directories=System.Object[]; Markers=System.Object[]}.Name)
- Source path: $Root
- Published as a standalone branch in kuppireddybhageerathareddy1110/some.

## Layout

- app
- env_i

## Technology Signals

- app\main.py
- env_i\Lib\site-packages\annotated_doc\main.py
- env_i\Lib\site-packages\fastapi\_compat\main.py
- env_i\Lib\site-packages\pip\_internal\cli\main.py
- env_i\Lib\site-packages\pip\_internal\main.py
- env_i\Lib\site-packages\pydantic\main.py
- env_i\Lib\site-packages\pydantic\v1\main.py
- env_i\Lib\site-packages\uvicorn\main.py

## Operational Notes

- Runtime secrets remain local in .env files and are not pushed.
- Generated dependency folders and build artifacts are excluded.
- Restore dependencies from the package manifests listed in packages.md.
