import torch
import torch.nn as nn
import timm


class MultiTaskBiomassModel(nn.Module):
    def __init__(self, backbone="efficientnet_b3", dropout=0.2):
        super().__init__()

        self.encoder = timm.create_model(
            backbone, pretrained=True, num_classes=0
        )

        feat_dim = self.encoder.num_features

        self.shared = nn.Sequential(
            nn.Linear(feat_dim, 512),
            nn.ReLU(),
            nn.Dropout(dropout)
        )

        self.head_components = nn.Linear(512, 3)
        self.head_gdm = nn.Linear(512, 1)
        self.head_total = nn.Linear(512, 1)

    def forward(self, x):
        x = self.encoder(x)
        x = self.shared(x)

        comp = self.head_components(x)
        gdm = self.head_gdm(x)
        total = self.head_total(x)

        return torch.cat([comp, gdm, total], dim=1)
