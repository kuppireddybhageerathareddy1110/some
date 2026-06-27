# CLAUDE.md - csiro-biomass (UAV Image Biomass Prediction)

This project uses deep learning and spectral analysis to predict biomass components (Dry Green, Dry Dead, Dry Clover, GDM) from UAV multispectral imagery. It features multi-branch PyTorch models (CNN + tabular spectral indexes) and an interactive Streamlit UI.

## Tech Stack & Architecture
- **Language**: Python 3.10+
- **Deep Learning Framework**: PyTorch (`torch`, `torchvision`)
- **Interactive UI**: Streamlit (`realtime_app.py`)
- **Computer Vision**: OpenCV (`cv2`)
- **Model Architecture**: Hybrid model mixing deep CNN features from UAV imagery with structured tabular vegetation indices (NDVI, EVI, SAVI, GNDVI) defined in `src/hybrid_model.py`.
- **Pretrained Weights**: `hybrid_best_v2.pth` (standard model) and `best_model.pth`.

---

## Quick Start Commands

### 1. Run the Streamlit Application (Inference)
To run the interactive web interface for uploading images and predicting biomass:
```bash
# Activate virtual environment
venv\Scripts\activate   # Windows
source venv/bin/activate # Unix

# Run the app
streamlit run realtime_app.py
```
- Access the web UI at `http://localhost:8501`

### 2. Model Training & Evaluation
To train a model from scratch or run evaluations:
```bash
# Standard training
python train.py

# Hybrid branch training (Version 2)
python hybrid_train_v2.py

# Run evaluation on test metrics
python evaluate.py
```

---

## Code Guidelines & Conventions
- **Module Imports**: Custom model code, datasets, and utilities are located under `src/`. Scripts add this path to their environment: `sys.path.append("src")`.
- **Spectral Bands**: Imagery inputs must have 4 bands: Red (R), Green (G), Blue (B), and Near-Infrared (NIR). If an RGB image is provided, the application will approximate the NIR band.
- **Model Conventions**: Use standard PyTorch dataset objects (`src/hybrid_dataset.py`) and explicit forward passes taking both imagery and tabular parameters: `model(image, tabular_indices)`.
