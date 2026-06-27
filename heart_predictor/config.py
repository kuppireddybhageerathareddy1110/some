from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT_DIR / "data"
MODELS_DIR = ROOT_DIR / "models"
OUTPUTS_DIR = ROOT_DIR / "outputs"

MODEL_BUNDLE_PATH = MODELS_DIR / "heart_model_bundle.pkl"
SUMMARY_PATH = OUTPUTS_DIR / "model_comparison.csv"

