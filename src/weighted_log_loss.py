import torch, numpy as np

class VarianceWeightedMSE(torch.nn.Module):
    def __init__(self, y_log):
        super().__init__()
        var = np.var(y_log, axis=0)
        w = 1 / (var + 1e-6)
        self.register_buffer("weights", torch.tensor(w, dtype=torch.float32))

    def forward(self, pred, target):
        return torch.mean(self.weights * (pred - target) ** 2)
