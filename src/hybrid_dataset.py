import os
import cv2
import torch
import numpy as np
import pandas as pd
from torch.utils.data import Dataset
import albumentations as A
from albumentations.pytorch import ToTensorV2
from sklearn.preprocessing import LabelEncoder
from .config import TARGET_COLS, IMG_SIZE, ROOT_DIR


class HybridDataset(Dataset):
    def __init__(self, csv_path, transforms=None):
        df = pd.read_csv(csv_path)

        # extract base image id
        df["base_id"] = df["sample_id"].str.split("__").str[0]

        # long -> wide (one row per image)
        wide = df.pivot_table(
            index=[
                "base_id",
                "image_path",
                "State",
                "Species",
                "Pre_GSHH_NDVI",
                "Height_Ave_cm"
            ],
            columns="target_name",
            values="target",
            aggfunc="first"
        ).reset_index()

        self.df = wide
        self.transforms = transforms

        # encode categoricals
        self.state_enc = LabelEncoder()
        self.species_enc = LabelEncoder()

        self.df["State_enc"] = self.state_enc.fit_transform(self.df["State"])
        self.df["Species_enc"] = self.species_enc.fit_transform(self.df["Species"])

        self.tab_cols = [
            "Pre_GSHH_NDVI",
            "Height_Ave_cm",
            "State_enc",
            "Species_enc"
        ]

        # force numeric
        self.df[self.tab_cols] = self.df[self.tab_cols].astype(np.float32)

        # log targets
        self.targets = np.log1p(self.df[TARGET_COLS].values)

    def __len__(self):
        return len(self.df)

    def __getitem__(self, idx):
        row = self.df.iloc[idx]

        img_path = os.path.join(ROOT_DIR, row["image_path"])
        image = cv2.imread(img_path)
        image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)

        if self.transforms:
            image = self.transforms(image=image)["image"]

        tab_vals = row[self.tab_cols].to_numpy(dtype=np.float32)
        tab = torch.from_numpy(tab_vals)

        target = torch.tensor(self.targets[idx], dtype=torch.float32)

        return image, tab, target


def get_transforms():
    return A.Compose([
        A.Resize(IMG_SIZE, IMG_SIZE),
        A.Normalize(),
        ToTensorV2()
    ])
