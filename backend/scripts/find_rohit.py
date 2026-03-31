from database.db import SessionLocal
from database import models

db = SessionLocal()
try:
    user = db.query(models.Patient).filter(models.Patient.email == "rohit@gmail.com").first()
    if user:
        print(f"FOUND: ID: {user.id}, Name: {user.name}, Email: {user.email}")
    else:
        print("NOT FOUND: rohit@gmail.com")
finally:
    db.close()
