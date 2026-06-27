import os, cv2, torch
import numpy as np, pandas as pd
from torch.utils.data import Dataset
from sklearn.preprocessing import LabelEncoder
import albumentations as A
from albumentations.pytorch import ToTensorV2
from .config import TARGET_COLS, IMG_SIZE, ROOT_DIR
from .tab_scaler import StandardScalerNP

class HybridDatasetV2(Dataset):
    def __init__(self, csv_path, transforms=None):
        df = pd.read_csv(csv_path)

        df["base_id"] = df["sample_id"].str.split("__").str[0]

        wide = df.pivot_table(
            index=["base_id","image_path","State","Species","Pre_GSHH_NDVI","Height_Ave_cm"],
            columns="target_name",
            values="target",
            aggfunc="first"
        ).reset_index()

        self.df = wide
        self.transforms = transforms

        self.df["State_enc"] = LabelEncoder().fit_transform(self.df["State"])
        self.df["Species_enc"] = LabelEncoder().fit_transform(self.df["Species"])

        self.tab_cols = ["Pre_GSHH_NDVI","Height_Ave_cm","State_enc","Species_enc"]

        self.df[self.tab_cols] = (
            self.df[self.tab_cols]
            .apply(pd.to_numeric, errors="coerce")
            .fillna(0.0)
        )

        self.scaler = StandardScalerNP()
        self.scaler.fit(self.df[self.tab_cols].values)
        self.tab_scaled = self.scaler.transform(self.df[self.tab_cols].values)

        self.targets = np.log1p(self.df[TARGET_COLS].values)

    def __len__(self):
        return len(self.df)

    def __getitem__(self, idx):
        row = self.df.iloc[idx]
        img = cv2.imread(os.path.join(ROOT_DIR, row["image_path"]))
        img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)

        if self.transforms:
            img = self.transforms(image=img)["image"]

        tab = torch.tensor(self.tab_scaled[idx], dtype=torch.float32)
        target = torch.tensor(self.targets[idx], dtype=torch.float32)

        return img, tab, target


def get_transforms():
    return A.Compose([
        A.Resize(IMG_SIZE, IMG_SIZE),
        A.Normalize(),
        ToTensorV2()
    ])
