# Architecture

## Project

- Name: $(@{Name=csiro-biomass; Directories=System.Object[]; Markers=System.Object[]}.Name)
- Source path: $Root
- Published as a standalone branch in kuppireddybhageerathareddy1110/some.

## Layout

- .devcontainer
- biomass_env
- test
- train

## Technology Signals

- app.py
- biomass_env\Lib\site-packages\pandas\pyproject.toml
- biomass_env\Lib\site-packages\pip\_internal\cli\main.py
- biomass_env\Lib\site-packages\pip\_internal\main.py
- biomass_env\Lib\site-packages\scipy\_lib\cobyqa\main.py
- biomass_env\Lib\site-packages\streamlit\components\v2\bidi_component\main.py
- requirements.txt

## Operational Notes

- Runtime secrets remain local in .env files and are not pushed.
- Generated dependency folders and build artifacts are excluded.
- Restore dependencies from the package manifests listed in packages.md.
