import torch
from torch.utils.data import DataLoader, random_split

from src.datasets import CSIRODataset, get_train_transforms, get_val_transforms
from src.models import MultiTaskBiomassModel
from src.losses import WeightedMSELoss
from src.train_utils import train_one_epoch, validate
from src.config import *


def main():
    device = "cuda" if torch.cuda.is_available() else "cpu"
    print("Device:", device)

    dataset = CSIRODataset(
        TRAIN_CSV,
        transforms=get_train_transforms()
    )

    val_size = int(0.2 * len(dataset))
    train_size = len(dataset) - val_size

    train_ds, val_ds = random_split(dataset, [train_size, val_size])
    val_ds.dataset.transforms = get_val_transforms()

    train_loader = DataLoader(
        train_ds, batch_size=BATCH_SIZE, shuffle=True, num_workers=0
    )
    val_loader = DataLoader(
        val_ds, batch_size=BATCH_SIZE, shuffle=False, num_workers=0
    )

    model = MultiTaskBiomassModel().to(device)
    optimizer = torch.optim.AdamW(model.parameters(), lr=LR)
    criterion = WeightedMSELoss(TARGET_WEIGHTS)

    best_val = float("inf")

    WARMUP_EPOCHS = 5

    for epoch in range(EPOCHS):

        # 🔥 Warm-up: NO physics loss
        if epoch < WARMUP_EPOCHS:
            alpha = 0.0
            beta = 0.0
        else:
            alpha = ALPHA
            beta = BETA

        train_loss = train_one_epoch(
            model,
            train_loader,
            optimizer,
            criterion,
            device,
            alpha,
            beta
        )

        val_loss = validate(model, val_loader, criterion, device)

        print(f"Epoch {epoch+1}/{EPOCHS}")
        print(f"Train Loss: {train_loss:.4f}")
        print(f"Val Loss:   {val_loss:.4f}")

        if val_loss < best_val:
            best_val = val_loss
            torch.save(model.state_dict(), "best_model.pth")
            print("✔ Saved best model")

    print("Training complete")


if __name__ == "__main__":
    main()
