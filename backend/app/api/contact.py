import os
import smtplib

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from dotenv import load_dotenv

load_dotenv()

router = APIRouter(
    prefix="/contact",
    tags=["Contact"]
)


class ContactMessage(BaseModel):
    name: str
    email: str
    subject: str
    message: str


@router.post("")
def send_contact_message(data: ContactMessage):

    try:
        sender_email = os.getenv("MAIL_USERNAME")
        sender_password = os.getenv("MAIL_PASSWORD")
        receiver_email = os.getenv("MAIL_TO")

        if not sender_email or not sender_password or not receiver_email:
            raise HTTPException(
                status_code=500,
                detail="Email configuration is missing."
            )

        email_message = MIMEMultipart()

        email_message["From"] = sender_email
        email_message["To"] = receiver_email
        email_message["Subject"] = f"MediVision AI: {data.subject}"

        body = f"""
New message from MediVision AI Contact Form

Name: {data.name}
Email: {data.email}
Subject: {data.subject}

Message:
{data.message}
"""

        email_message.attach(
            MIMEText(body, "plain")
        )

        with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:

            server.login(
                sender_email,
                sender_password
            )

            server.sendmail(
                sender_email,
                receiver_email,
                email_message.as_string()
            )

        return {
            "success": True,
            "message": "Message sent successfully."
        }

    except HTTPException:
        raise

    except Exception as e:
        print("Contact email error:", e)

        raise HTTPException(
            status_code=500,
            detail="Unable to send message."
        )