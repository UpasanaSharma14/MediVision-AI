import os
from PIL import Image
import matplotlib.pyplot as plt

# Dataset path
dataset_path = "../dataset/chest_xray"

# Folders
train_path = os.path.join(dataset_path, "train")
test_path = os.path.join(dataset_path, "test")
val_path = os.path.join(dataset_path, "val")


# Function to count images
def count_images(folder):
    normal = len(os.listdir(os.path.join(folder, "NORMAL")))
    pneumonia = len(os.listdir(os.path.join(folder, "PNEUMONIA")))

    print(f"\nFolder: {folder}")
    print(f"Normal Images     : {normal}")
    print(f"Pneumonia Images  : {pneumonia}")


# Count images
count_images(train_path)
count_images(test_path)
count_images(val_path)


# Display one sample image from each class
normal_image_path = os.path.join(
    train_path,
    "NORMAL",
    os.listdir(os.path.join(train_path, "NORMAL"))[0]
)

pneumonia_image_path = os.path.join(
    train_path,
    "PNEUMONIA",
    os.listdir(os.path.join(train_path, "PNEUMONIA"))[0]
)

normal_image = Image.open(normal_image_path)
pneumonia_image = Image.open(pneumonia_image_path)

plt.figure(figsize=(10,5))

plt.subplot(1,2,1)
plt.imshow(normal_image, cmap="gray")
plt.title("Normal Chest X-Ray")
plt.axis("off")

plt.subplot(1,2,2)
plt.imshow(pneumonia_image, cmap="gray")
plt.title("Pneumonia Chest X-Ray")
plt.axis("off")

plt.show()