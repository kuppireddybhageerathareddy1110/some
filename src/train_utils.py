import torch
from tqdm import tqdm
from .losses import consistency_loss


def train_one_epoch(model, loader, optimizer, criterion, device, alpha, beta):
    model.train()
    total_loss = 0.0

    for imgs, targets in tqdm(loader):
        imgs = imgs.to(device)
        targets = targets.to(device)

        optimizer.zero_grad()

        preds = model(imgs)

        # Supervised loss
        loss = criterion(preds, targets)

        # Physics loss (after warmup only)
        if alpha > 0 and beta > 0:
            loss = loss + consistency_loss(preds, alpha, beta)

        # 🔒 HARD FAIL if loss is invalid
        if not torch.isfinite(loss):
            raise RuntimeError("❌ Non-finite loss detected — aborting training")

        loss.backward()

        # Gradient clipping
        torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=5.0)

        optimizer.step()
        total_loss += loss.item()

    return total_loss / len(loader)


@torch.no_grad()
def validate(model, loader, criterion, device):
    model.eval()
    total_loss = 0.0

    for imgs, targets in loader:
        imgs = imgs.to(device)
        targets = targets.to(device)

        preds = model(imgs)
        loss = criterion(preds, targets)

        # 🔒 HARD FAIL if loss is invalid
        if not torch.isfinite(loss):
            raise RuntimeError("❌ Non-finite validation loss detected")

        total_loss += loss.item()

    return total_loss / len(loader)
