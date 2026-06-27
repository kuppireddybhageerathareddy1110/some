import torch
import torch.nn as nn
from torchvision import models


class HybridBiomassModel(nn.Module):
    def __init__(self, tab_dim=4, out_dim=5):
        super().__init__()

        self.cnn = models.resnet18(weights=models.ResNet18_Weights.DEFAULT)
        self.cnn.fc = nn.Identity()
        cnn_dim = 512

        self.tab_net = nn.Sequential(
            nn.Linear(tab_dim, 32),
            nn.ReLU(),
            nn.BatchNorm1d(32)
        )

        self.head = nn.Sequential(
            nn.Linear(cnn_dim + 32, 128),
            nn.ReLU(),
            nn.Dropout(0.3),
            nn.Linear(128, out_dim)
        )

    def forward(self, img, tab):
        img_feat = self.cnn(img)
        tab_feat = self.tab_net(tab)
        x = torch.cat([img_feat, tab_feat], dim=1)
        return self.head(x)
