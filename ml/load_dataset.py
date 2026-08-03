from torchvision import datasets, transforms
from torch.utils.data import DataLoader

# Image Transformations
transform = transforms.Compose([
    transforms.Resize((224, 224)),
    transforms.ToTensor()
])

# Load Dataset
train_dataset = datasets.ImageFolder(
    root="../dataset/chest_xray/train",
    transform=transform
)

# Create DataLoader
train_loader = DataLoader(
    train_dataset,
    batch_size=32,
    shuffle=True
)

print("Total Images:", len(train_dataset))
print("Classes:", train_dataset.classes)
print("Labels:", train_dataset.class_to_idx)

# Get one batch
images, labels = next(iter(train_loader))

print("\nBatch Shape:", images.shape)
print("Labels:", labels)