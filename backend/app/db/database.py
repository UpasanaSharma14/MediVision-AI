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
     print("DATABASE_URL:", DATABASE_URL)

    result = conn.execute(text("""
        SELECT
            current_database() AS db,
            current_schema() AS schema,
            inet_server_addr() AS server_ip,
            inet_server_port() AS port;
    """))

    print("DATABASE DETAILS:")
    for row in result:
        print(row)

    result = conn.execute(text("""
        SELECT *
        FROM information_schema.columns
        WHERE table_name = 'predictions';
    """))

    rows = result.fetchall()

    print("TOTAL COLUMNS:", len(rows))
    for row in rows:
        print(row)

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