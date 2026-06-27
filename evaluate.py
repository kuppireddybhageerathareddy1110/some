import torch
import numpy as np
from torch.utils.data import DataLoader
from src.datasets import CSIRODataset, get_val_transforms
from src.models import MultiTaskBiomassModel
from src.metrics import regression_metrics
from src.config import *

device = "cuda" if torch.cuda.is_available() else "cpu"

dataset = CSIRODataset(TRAIN_CSV, transforms=get_val_transforms())
loader = DataLoader(dataset, batch_size=16, shuffle=False)

model = MultiTaskBiomassModel().to(device)
model.load_state_dict(torch.load("best_model.pth", map_location=device))
model.eval()

all_preds, all_targets = [], []

with torch.no_grad():
    for imgs, targets in loader:
        imgs = imgs.to(device)
        preds = model(imgs)

        preds = torch.expm1(preds).cpu().numpy()
        targets = torch.expm1(targets).cpu().numpy()

        all_preds.append(preds)
        all_targets.append(targets)

all_preds = np.vstack(all_preds)
all_targets = np.vstack(all_targets)

metrics = regression_metrics(all_targets, all_preds)

for k, v in metrics.items():
    print(k, "RMSE:", round(v["RMSE"], 3), "R2:", round(v["R2"], 3))
