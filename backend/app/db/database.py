from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker, declarative_base
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

# Get database URL
DATABASE_URL = os.getenv("DATABASE_URL")

print("DATABASE_URL:", DATABASE_URL)

# Create database engine
engine = create_engine(DATABASE_URL)

# ==========================
# DEBUG DATABASE CONNECTION
# ==========================
try:
    with engine.connect() as conn:
        print("✅ Connected to PostgreSQL")

        result = conn.execute(text("""
            SELECT column_name
            FROM information_schema.columns
            WHERE table_name = 'predictions'
            ORDER BY ordinal_position;
        """))

        print("========== PREDICTIONS TABLE COLUMNS ==========")

        for row in result:
            print(row[0])

        print("==============================================")

except Exception as e:
    print("❌ Database Error:")
    print(e)

# Create Session
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# Base class
Base = declarative_base()