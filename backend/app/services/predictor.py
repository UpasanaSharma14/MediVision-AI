import torch
import torch.nn as nn
from torchvision import models, transforms
from PIL import Image
from pathlib import Path

torch.set_grad_enabled(False)

BASE_DIR = Path(__file__).resolve().parents[3]
MODEL_PATH = BASE_DIR / "ml" / "pneumonia_model.pth"

CLASS_NAMES = [
    "NORMAL",
    "PNEUMONIA"
]

model = None


def get_model():
    global model

    if model is None:
        print("Loading AI Model...")

        model = models.resnet50(weights=None)

        model.fc = nn.Linear(
            model.fc.in_features,
            2
        )

        state = torch.load(
            MODEL_PATH,
            map_location="cpu"
        )

        model.load_state_dict(state)

        del state

        model.eval()

    return model


transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor(),
    transforms.Normalize(
        mean=[0.485, 0.456, 0.406],
        std=[0.229, 0.224, 0.225]
    )
])


def predict_image(image_path):

    model = get_model()

    image = Image.open(image_path).convert("RGB")

    image = transform(image)

    image = image.unsqueeze(0)

    with torch.no_grad():

        outputs = model(image)

        probabilities = torch.softmax(outputs, dim=1)

        confidence, predicted = torch.max(
            probabilities,
            1
        )

    return {
        "prediction": CLASS_NAMES[predicted.item()],
        "confidence": round(
            confidence.item() * 100,
            2
        )
    }