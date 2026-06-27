import torch
import numpy as np
from src.models import MultiTaskBiomassModel
from src.config import MC_SAMPLES


def mc_dropout_predict(model, image):
    model.train()  # enable dropout
    preds = []

    for _ in range(MC_SAMPLES):
        preds.append(model(image).cpu().numpy())

    preds = np.stack(preds)
    return preds.mean(axis=0), preds.std(axis=0)
