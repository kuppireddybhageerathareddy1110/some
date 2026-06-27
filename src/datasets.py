import os
import cv2
import numpy as np
import pandas as pd
import torch
from torch.utils.data import Dataset
import albumentations as A
from albumentations.pytorch import ToTensorV2
from .config import TARGET_COLS, IMG_SIZE, ROOT_DIR


def get_train_transforms():
    return A.Compose([
        A.Resize(IMG_SIZE, IMG_SIZE),
        A.HorizontalFlip(p=0.5),
        A.VerticalFlip(p=0.5),
        A.Rotate(limit=15, p=0.5),
        A.RandomBrightnessContrast(p=0.5),
        A.Normalize(),
        ToTensorV2()
    ])


def get_val_transforms():
    return A.Compose([
        A.Resize(IMG_SIZE, IMG_SIZE),
        A.Normalize(),
        ToTensorV2()
    ])

class CSIRODataset(Dataset):
    def __init__(self, csv_path, transforms=None):
        self.df = pd.read_csv(csv_path)
        self.transforms = transforms

        # ---- TARGET CLEANING (MANDATORY) ----
        targets = self.df[TARGET_COLS].values.astype(np.float32)

        # Replace NaN / Inf → 0
        targets = np.nan_to_num(
            targets,
            nan=0.0,
            posinf=0.0,
            neginf=0.0
        )

        # Biomass must be non-negative
        targets = np.clip(targets, a_min=0.0, a_max=None)

        # Log transform (SAFE now)
        self.targets = np.log1p(targets)

        # 🔒 Fail fast if anything is still wrong
        assert np.isfinite(self.targets).all(), "❌ Non-finite targets after cleaning!"

    def __len__(self):
        return len(self.df)

    def __getitem__(self, idx):
        row = self.df.iloc[idx]

        # image_path stored as relative path like "train/IDxxxx.jpg"
        img_path = os.path.join(ROOT_DIR, row["image_path"])

        image = cv2.imread(img_path)
        if image is None:
            raise FileNotFoundError(f"Missing image: {img_path}")

        image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

        if self.transforms:
            image = self.transforms(image=image)["image"]

        target = torch.tensor(self.targets[idx], dtype=torch.float32)
        return image, target
