from database.db import SessionLocal
from database import models
import json

db = SessionLocal()
try:
    pid = 7
    p = db.query(models.Patient).filter(models.Patient.id == pid).first()
    print(f"PATIENT {pid}: {p.name if p else 'NOT FOUND'}")
    
    plans = db.query(models.RehabPlan).filter(models.RehabPlan.patient_id == pid).all()
    print(f"PLANS for {pid}:")
    for pl in plans:
        print(f"  ID: {pl.id}, Week: {pl.week_number}")
        
    reports = db.query(models.WeeklyReport).filter(models.WeeklyReport.patient_id == pid).all()
    print(f"REPORTS for {pid}:")
    for r in reports:
        print(f"  ID: {r.id}, Week: {r.week_number}")

finally:
    db.close()
