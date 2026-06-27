import pandas as pd
from app.config import DATA_PATH

def load_interactions():
    return pd.read_csv(f"{DATA_PATH}/interactions.csv")

def load_items():
    return pd.read_csv(f"{DATA_PATH}/items.csv")
