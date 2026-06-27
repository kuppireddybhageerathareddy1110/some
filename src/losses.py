import torch
import torch.nn as nn


class WeightedMSELoss(nn.Module):
    """
    Weighted MSE in LOG space
    """
    def __init__(self, weights):
        super().__init__()
        self.register_buffer(
            "weights", torch.tensor(weights, dtype=torch.float32)
        )

    def forward(self, preds, targets):
        # 🔒 Clamp to avoid exploding values
        preds = torch.clamp(preds, min=-5.0, max=5.0)
        targets = torch.clamp(targets, min=-5.0, max=5.0)

        loss = 0.0
        for i in range(preds.shape[1]):
            loss += self.weights[i] * torch.mean(
                (preds[:, i] - targets[:, i]) ** 2
            )
        return loss


def consistency_loss(preds, alpha=0.1, beta=0.1):
    """
    Physics constraints applied SAFELY
    """
    # 🔒 Clamp BEFORE exp
    preds = torch.clamp(preds, min=-5.0, max=5.0)
    preds = torch.expm1(preds)

    green = preds[:, 0]
    dead = preds[:, 1]
    clover = preds[:, 2]
    gdm = preds[:, 3]
    total = preds[:, 4]

    loss1 = torch.mean((gdm - (green + clover)) ** 2)
    loss2 = torch.mean((total - (gdm + dead)) ** 2)

    return alpha * loss1 + beta * loss2
