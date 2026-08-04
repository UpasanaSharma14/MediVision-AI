from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
from app.api.auth import router as auth_router
from app.api.prediction import router as prediction_router
app = FastAPI(
    title="MediVision AI API",
    description="AI Powered Medical Diagnosis Backend",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",

        # Production domain
        "https://medi-vision-ai-eta.vercel.app",

        # Current preview deployment
        "https://medi-vision-ai-git-main-upa3.vercel.app",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(auth_router)
app.include_router(prediction_router)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")
@app.get("/")
def home():
    return {
        "message": "Welcome to MediVision AI Backend 🚀"
    }


@app.get("/health")
def health():
    return {
        "status": "Server is Running ✅"
    }