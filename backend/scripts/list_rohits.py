from database.db import SessionLocal
from database import models

db = SessionLocal()
try:
    users = db.query(models.Patient).filter(models.Patient.email == "rohit@gmail.com").all()
    print(f"Total found: {len(users)}")
    for u in users:
        print(f"ID: {u.id}, Name: {u.name}, Email: {u.email}")
finally:
    db.close()
