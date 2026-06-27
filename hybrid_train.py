import torch
from torch.utils.data import DataLoader, random_split
from src.hybrid_dataset import HybridDataset, get_transforms
from src.hybrid_model import HybridBiomassModel
from src.hybrid_train_utils import train_one_epoch_hybrid, validate_hybrid
from src.losses import WeightedMSELoss
from src.config import *

device = "cuda" if torch.cuda.is_available() else "cpu"
print("Device:", device)

dataset = HybridDataset("train.csv", transforms=get_transforms())

val_size = int(0.2 * len(dataset))
train_size = len(dataset) - val_size
train_ds, val_ds = random_split(dataset, [train_size, val_size])

train_loader = DataLoader(train_ds, batch_size=16, shuffle=True)
val_loader = DataLoader(val_ds, batch_size=16)

model = HybridBiomassModel().to(device)
optimizer = torch.optim.AdamW(model.parameters(), lr=1e-4)
criterion = WeightedMSELoss(TARGET_WEIGHTS)

best_val = float("inf")

for epoch in range(30):
    train_loss = train_one_epoch_hybrid(
    model, train_loader, optimizer, criterion, device, alpha=0.1, beta=0.1)

    val_loss = validate_hybrid(model, val_loader, criterion, device)

    print(f"Epoch {epoch+1}")
    print(f"Train: {train_loss:.4f}  Val: {val_loss:.4f}")

    if val_loss < best_val:
        best_val = val_loss
        torch.save(model.state_dict(), "hybrid_best.pth")
        print("✔ Saved")

print("Hybrid training complete")
