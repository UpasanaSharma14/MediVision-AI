import torch
import torch.nn as nn

from torchvision import models, transforms
from PIL import Image

from pytorch_grad_cam import GradCAM
from pytorch_grad_cam.utils.image import show_cam_on_image

import numpy as np
import cv2

# -----------------------------
# Load Model
# -----------------------------
model = models.resnet50(weights=None)

model.fc = nn.Linear(model.fc.in_features, 2)

model.load_state_dict(torch.load("pneumonia_model.pth"))

model.eval()

print("Model Loaded Successfully!")

# -----------------------------
# Image Transform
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
# Load Image
# -----------------------------
image = Image.open("../sample_images/test.jpg").convert("RGB")

input_tensor = transform(image).unsqueeze(0)

print("Image Loaded Successfully!")
# -----------------------------
# Target Layer for Grad-CAM
# -----------------------------
target_layers = [model.layer4[-1]]

# Create GradCAM object
cam = GradCAM(
    model=model,
    target_layers=target_layers
)

# Generate Heatmap
grayscale_cam = cam(input_tensor=input_tensor)

grayscale_cam = grayscale_cam[0]

print("Grad-CAM Generated Successfully!")
# -----------------------------
# Overlay Heatmap on Original Image
# -----------------------------

# Convert original image to numpy array
# Resize original image to match the Grad-CAM size
image = image.resize((224, 224))

rgb_image = np.array(image).astype(np.float32) / 255.0

# Create overlay
visualization = show_cam_on_image(
    rgb_image,
    grayscale_cam,
    use_rgb=True
)

# Save Result
cv2.imwrite(
    "../reports/gradcam_result.jpg",
    cv2.cvtColor(visualization, cv2.COLOR_RGB2BGR)
)

print("Grad-CAM image saved successfully!")