import torch
import torch.nn as nn
from torchvision import models

# Load pretrained ResNet50 model
model = models.resnet50(weights=models.ResNet50_Weights.DEFAULT)

# Freeze all pretrained layers
for param in model.parameters():
    param.requires_grad = False

# Replace the final layer
model.fc = nn.Linear(model.fc.in_features, 2)

# Print the model
print(model)

# Display output classes
print("\nOutput Features:", model.fc.out_features)