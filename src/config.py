import os

ROOT_DIR = os.getcwd()

TRAIN_CSV = os.path.join(ROOT_DIR, "train_wide.csv")
TEST_CSV = os.path.join(ROOT_DIR, "test.csv")

TRAIN_IMG_DIR = os.path.join(ROOT_DIR, "train")
TEST_IMG_DIR = os.path.join(ROOT_DIR, "test")

# 5 biomass targets (ORDER MATTERS)
TARGET_COLS = [
    "Dry_Green_g",
    "Dry_Dead_g",
    "Dry_Clover_g",
    "GDM_g",
    "Dry_Total_g"
]

# Kaggle weights in same order
TARGET_WEIGHTS = [0.1, 0.1, 0.1, 0.2, 0.5]

IMG_SIZE = 224
BATCH_SIZE = 16
EPOCHS = 40
LR = 3e-5
SEED = 42

# For later (physics / uncertainty)
ALPHA = 0.05
BETA = 0.05
MC_SAMPLES = 20
