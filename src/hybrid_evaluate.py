import sys, os
sys.path.append(os.path.dirname(os.path.dirname(__file__)))

import torch
import numpy as np
from torch.utils.data import DataLoader, random_split
from src.hybrid_dataset import HybridDataset, get_transforms
from src.hybrid_model import HybridBiomassModel
from src.metrics import regression_metrics
from src.config import *

device = "cuda" if torch.cuda.is_available() else "cpu"

dataset = HybridDataset("train.csv", transforms=get_transforms())
val_size = int(0.2 * len(dataset))
train_size = len(dataset) - val_size
_, val_ds = random_split(dataset, [train_size, val_size])

val_loader = DataLoader(val_ds, batch_size=16, shuffle=False)

model = HybridBiomassModel().to(device)
model.load_state_dict(torch.load("hybrid_best.pth", map_location=device))
model.eval()

all_preds, all_targets = [], []

with torch.no_grad():
    for imgs, tabs, targets in val_loader:
        imgs, tabs = imgs.to(device), tabs.to(device)
        preds = model(imgs, tabs)

        preds = torch.expm1(preds).cpu().numpy()
        targets = torch.expm1(targets).cpu().numpy()

        all_preds.append(preds)
        all_targets.append(targets)

all_preds = np.vstack(all_preds)
all_targets = np.vstack(all_targets)

metrics = regression_metrics(all_targets, all_preds)

for k, v in metrics.items():
    print(f"{k}: RMSE={v['RMSE']:.2f}, R2={v['R2']:.3f}")
