import torch
from tqdm import tqdm
from src.losses import consistency_loss


def train_one_epoch_hybrid(model, loader, optimizer, criterion, device, alpha=0.1, beta=0.1):
    model.train()
    total = 0.0

    for imgs, tabs, targets in tqdm(loader):
        imgs = imgs.to(device)
        tabs = tabs.to(device)
        targets = targets.to(device)

        optimizer.zero_grad()
        preds = model(imgs, tabs)

        # supervised loss
        loss = criterion(preds, targets)

        # physics consistency
        loss = loss + consistency_loss(preds, alpha, beta)

        if not torch.isfinite(loss):
            continue

        loss.backward()
        torch.nn.utils.clip_grad_norm_(model.parameters(), 5.0)
        optimizer.step()

        total += loss.item()

    return total / max(1, len(loader))


@torch.no_grad()
def validate_hybrid(model, loader, criterion, device):
    model.eval()
    total = 0.0

    for imgs, tabs, targets in loader:
        imgs = imgs.to(device)
        tabs = tabs.to(device)
        targets = targets.to(device)

        preds = model(imgs, tabs)
        loss = criterion(preds, targets)

        if not torch.isfinite(loss):
            continue

        total += loss.item()

    return total / max(1, len(loader))
