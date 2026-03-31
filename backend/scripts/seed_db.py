from database.db import SessionLocal, init_db
from database import models
from schemas import schemas
from ml_model.predict import predict_recovery
from database import crud
from genai.planner import get_mock_plan
import json

def seed():
    init_db()
    db = SessionLocal()
    if db.query(models.Patient).count() > 0:
        print("Database already seeded.")
        return
        
    print("Seeding sample patient...")
    patient = models.Patient(
        name="Demo Patient",
        age=32,
        gender="Male",
        injury_type="ACL Reconstruction",
        surgery_type="Arthroscopic",
        surgery_date="2024-01-15",
        surgeon_name="Dr. Smith",
        baseline_pain=8,
        baseline_mobility=2,
        existing_conditions="None"
    )
    db.add(patient)
    db.commit()
    db.refresh(patient)
    
    # 4 weeks of data
    for week in range(1, 5):
        report = schemas.WeeklyCheckinRequest(
            patient_id=patient.id,
            week_number=week,
            pain_score=max(1, 8 - week),
            mobility_score=min(10, 2 + week),
            completed_exercises=["Quad Sets", "Heel Slides", "Straight Leg Raises"],
            patient_notes="Feeling better."
        )
        completion_pct = 60.0
        
        ml_result = predict_recovery(patient, report)
        db_report = crud.log_weekly_report(db, report, completion_pct)
        crud.update_report_ml_data(db, db_report.id, ml_result["predicted_recovery_pct"], ml_result["status"])
        
        # Plan
        mock_plan = get_mock_plan(week)
        crud.save_rehab_plan(db, patient.id, week, mock_plan)
        
    print("Seeding complete.")

if __name__ == "__main__":
    seed()
