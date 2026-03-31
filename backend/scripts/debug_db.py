from database.db import SessionLocal
from database import models
import json

db = SessionLocal()
try:
    patients = db.query(models.Patient).all()
    print("PATIENTS:")
    for p in patients:
        print(f"ID: {p.id}, Email: {p.email}, Name: {p.name}")
        
    plans = db.query(models.RehabPlan).all()
    print("\nREHAB PLANS:")
    for pl in plans:
        print(f"ID: {pl.id}, PatientID: {pl.patient_id}, Week: {pl.week_number}")
        
    reports = db.query(models.WeeklyReport).all()
    print("\nWEEKLY REPORTS:")
    for r in reports:
        print(f"ID: {r.id}, PatientID: {r.patient_id}, Week: {r.week_number}")

finally:
    db.close()
