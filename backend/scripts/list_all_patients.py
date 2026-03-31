from database.db import SessionLocal
from database import models

db = SessionLocal()
try:
    patients = db.query(models.Patient).all()
    print("PATIENTS IN DB:")
    for p in patients:
        print(f"ID: {p.id}, Email: {p.email}, Name: {p.name}")
finally:
    db.close()
