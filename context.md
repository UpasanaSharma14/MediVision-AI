# MediVision AI - Project Context

## Project Overview
MediVision AI is an AI-powered medical diagnosis application. It allows users to upload medical images (currently focused on Chest X-Rays for Pneumonia vs. Normal classification) and get AI-generated predictions along with visual explainability (Grad-CAM).

The project is structured into three main components: a **Frontend** (React), a **Backend** (FastAPI), and an **ML** directory (PyTorch).

## Tech Stack
### Backend
- **Framework**: FastAPI (Python)
- **Database**: PostgreSQL with SQLAlchemy (ORM)
- **ML Integration**: PyTorch (Inference), OpenCV, Scikit-Learn
- **Server**: Uvicorn

### Frontend
- **Framework**: React (Bootstrapped with Vite)
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **Animations**: Framer Motion
- **Utilities**: Axios (HTTP requests), jsPDF (Report generation)

### Machine Learning
- **Framework**: PyTorch
- **Model**: Pre-trained ResNet50 (Fine-tuned for binary classification: Pneumonia vs. Normal)
- **Explainability**: Grad-CAM for visualizing model attention on X-Rays

---

## Directory Structure

### `/backend`
Contains the FastAPI backend application.
- **`app/main.py`**: The entrypoint of the FastAPI server. Registers routers for `auth`, `prediction`, and `contact`.
- **`app/api/`**: Contains the API routers/controllers.
- **`app/models/`**: SQLAlchemy database models (e.g., `User`, `Prediction`).
- **`app/schemas/`**: Pydantic models for data validation.
- **`app/services/`**: Business logic, which likely includes the ML model inference and Grad-CAM generation.
- **`app/db/`**: Database connection and session management.
- **`uploads/`**: Stores user-uploaded images and generated Grad-CAM heatmaps.

### `/frontend`
Contains the React frontend.
- **`src/routes/AppRoutes.jsx`**: Defines the application routes (Landing, Authentication, Dashboard, Upload, History, Result, etc.).
- **`src/pages/`**: Contains the main views for the application.
- **`src/components/`**: Reusable UI components.
- **`src/services/`**: API client functions for communicating with the backend.

### `/ml`
Contains the machine learning scripts used for training and evaluating the AI model.
- **`model.py`**: Defines the PyTorch ResNet50 model architecture.
- **`train.py` & `evaluate.py`**: Scripts for training and evaluating the model.
- **`gradcam.py`**: Script to generate Class Activation Maps for model explainability.
- **`pneumonia_model.pth`**: The saved pre-trained model weights.

### Other Directories
- **`/dataset`**: Directory for the training dataset.
- **`/sample_images`**: Sample X-Ray images for testing the application.
- **`/reports`**: Directory likely used for storing or managing generated diagnostic reports.
