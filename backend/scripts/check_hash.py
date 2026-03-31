from database.db import SessionLocal
from database import models
from database.crud import verify_password

db = SessionLocal()
try:
    user = db.query(models.Patient).filter(models.Patient.email == "rohit@gmail.com").first()
    if user:
        print(f"User: {user.email}")
        print(f"Hash: {user.password_hash}")
        # Test with common passwords if needed, but let's just see the hash
    else:
        print("User not found")
finally:
    db.close()
