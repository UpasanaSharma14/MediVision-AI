import torch
import torch.nn as nn
import torch.optim as optim

from torchvision import datasets, transforms, models
from torch.utils.data import DataLoader

# -----------------------------
# Image Transformations
# -----------------------------
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])

# -----------------------------
# Load Training Dataset
# -----------------------------
train_dataset = datasets.ImageFolder(
    root="../dataset/chest_xray/train",
    transform=transform
)

train_loader = DataLoader(
    train_dataset,
    batch_size=32,
    shuffle=True
)

print("Training Images:", len(train_dataset))
print("Classes:", train_dataset.classes)

# -----------------------------
# Load Pretrained ResNet50
# -----------------------------
model = models.resnet50(weights=models.ResNet50_Weights.DEFAULT)

# Freeze pretrained layers
for param in model.parameters():
    param.requires_grad = False

# Replace final layer
model.fc = nn.Linear(model.fc.in_features, 2)

print("\nModel Ready!")

# -----------------------------
# Loss Function & Optimizer
# -----------------------------
criterion = nn.CrossEntropyLoss()

optimizer = optim.Adam(
    model.fc.parameters(),
    lr=0.001
)

print("Loss Function:", criterion)
print("Optimizer: Adam")

# -----------------------------
# Training
# -----------------------------
epochs = 5

for epoch in range(epochs):

    model.train()

    running_loss = 0.0

    for batch_idx, (images, labels) in enumerate(train_loader):

        optimizer.zero_grad()

        outputs = model(images)

        loss = criterion(outputs, labels)

        loss.backward()

        optimizer.step()

        running_loss += loss.item()

        if batch_idx % 20 == 0:
            print(
                f"Epoch [{epoch+1}/{epochs}] "
                f"Batch [{batch_idx}/{len(train_loader)}] "
                f"Loss: {loss.item():.4f}"
            )

    epoch_loss = running_loss / len(train_loader)

    print(f"\nEpoch {epoch+1} Completed")
    print(f"Average Loss: {epoch_loss:.4f}")
    print("-" * 50)

# -----------------------------
# Save Model
# -----------------------------
torch.save(model.state_dict(), "pneumonia_model.pth")

print("\n🎉 Training Completed Successfully!")
print("Model saved as pneumonia_model.pth")