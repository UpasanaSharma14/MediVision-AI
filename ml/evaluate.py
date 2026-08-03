import torch
import torch.nn as nn

from torchvision import datasets, transforms, models
from torch.utils.data import DataLoader

from sklearn.metrics import (
    accuracy_score,
    confusion_matrix,
    classification_report
)

# -----------------------------
# Image Transformations
# -----------------------------
transform = transforms.Compose([
    transforms.Resize((224,224)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485,0.456,0.406],
        std=[0.229,0.224,0.225]
    )
])

# -----------------------------
# Load Test Dataset
# -----------------------------
test_dataset = datasets.ImageFolder(
    root="../dataset/chest_xray/test",
    transform=transform
)

test_loader = DataLoader(
    test_dataset,
    batch_size=32,
    shuffle=False
)

print("Test Images:", len(test_dataset))

# -----------------------------
# Load Model
# -----------------------------
model = models.resnet50(weights=None)

model.fc = nn.Linear(model.fc.in_features, 2)

model.load_state_dict(torch.load("pneumonia_model.pth"))

model.eval()

print("Model Loaded Successfully!")
# -----------------------------
# Make Predictions
# -----------------------------
all_labels = []
all_predictions = []

with torch.no_grad():

    for images, labels in test_loader:

        outputs = model(images)

        _, predicted = torch.max(outputs, 1)

        all_labels.extend(labels.numpy())
        all_predictions.extend(predicted.numpy())

print("Predictions Completed!") 
# -----------------------------
# Calculate Accuracy
# -----------------------------
accuracy = accuracy_score(
    all_labels,
    all_predictions
)

print(f"\nAccuracy: {accuracy*100:.2f}%")
# -----------------------------
# Confusion Matrix
# -----------------------------
cm = confusion_matrix(
    all_labels,
    all_predictions
)

print("\nConfusion Matrix:")
print(cm)
# -----------------------------
# Classification Report
# -----------------------------
print("\nClassification Report:\n")

print(classification_report(
    all_labels,
    all_predictions,
    target_names=test_dataset.classes
))