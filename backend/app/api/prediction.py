from fastapi import APIRouter, UploadFile, File, Depends
from sqlalchemy.orm import Session

import os
import shutil

from app.dependencies import get_db
from app.core.auth import get_current_user
from app.models.user import User
from app.models.prediction import Prediction
from app.services.predictor import predict_image

router = APIRouter(
    prefix="/predict",
    tags=["Prediction"]
)

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


# =========================
# PREDICT X-RAY
# =========================

@router.post("/")
async def predict(
    image: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    file_path = os.path.join(
        UPLOAD_FOLDER,
        image.filename
    )

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(image.file, buffer)

    result = predict_image(file_path)

    new_prediction = Prediction(
        user_id=current_user.id,
        image_name=image.filename,
        prediction=result["prediction"],
        confidence=result["confidence"]
    )

    db.add(new_prediction)
    db.commit()
    db.refresh(new_prediction)

    return {
        "prediction_id": new_prediction.id,
        "filename": image.filename,
        "prediction": result["prediction"],
        "confidence": result["confidence"]
    }


# =========================
# GET SCAN HISTORY
# =========================

@router.get("/")
def get_predictions(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    predictions = (
        db.query(Prediction)
        .filter(Prediction.user_id == current_user.id)
        .order_by(Prediction.id.desc())
        .all()
    )

    return [
        {
            "id": prediction.id,
            "image_name": prediction.image_name,
            "prediction": prediction.prediction,
            "confidence": prediction.confidence
        }
        for prediction in predictions
    ]