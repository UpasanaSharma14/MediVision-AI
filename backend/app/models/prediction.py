from sqlalchemy import Column, Integer, String, Float, ForeignKey
from app.db.database import Base


class Prediction(Base):

    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True, index=True)

    user_id = Column(Integer, ForeignKey("users.id"))

    image_name = Column(String)

    prediction = Column(String)

    confidence = Column(Float)