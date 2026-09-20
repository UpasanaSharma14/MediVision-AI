from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime
from datetime import datetime

from app.db.database import Base


class Prediction(Base):

    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    image_name = Column(String)

    prediction = Column(String)

    confidence = Column(Float)

    patient_name = Column(String, nullable=True)

    patient_age = Column(String, nullable=True)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )