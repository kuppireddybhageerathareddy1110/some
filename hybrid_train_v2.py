import torch
from torch.utils.data import DataLoader, random_split
from src.hybrid_dataset_v2 import HybridDatasetV2, get_transforms
from src.hybrid_model import HybridBiomassModel
from src.hybrid_train_utils import train_one_epoch_hybrid, validate_hybrid
from src.weighted_log_loss import VarianceWeightedMSE

device = "cuda" if torch.cuda.is_available() else "cpu"
print("Device:", device)

dataset = HybridDatasetV2("train.csv", transforms=get_transforms())

val_size = int(0.2 * len(dataset))
train_size = len(dataset) - val_size
train_ds, val_ds = random_split(dataset, [train_size, val_size])

train_loader = DataLoader(train_ds, batch_size=16, shuffle=True)
val_loader = DataLoader(val_ds, batch_size=16)

criterion = VarianceWeightedMSE(dataset.targets)
model = HybridBiomassModel().to(device)
optimizer = torch.optim.AdamW(model.parameters(), lr=5e-5)

best = 1e9
for epoch in range(40):
    t = train_one_epoch_hybrid(model, train_loader, optimizer, criterion, device)
    v = validate_hybrid(model, val_loader, criterion, device)
    print(f"Epoch {epoch+1}  Train={t:.4f}  Val={v:.4f}")

    if v < best:
        best = v
        torch.save(model.state_dict(), "hybrid_best_v2.pth")
        print("✔ saved")
