import json
from datetime import datetime
from sqlalchemy.orm import Session
from . import models
from schemas import schemas

import bcrypt

def hash_password(password: str) -> str:
    """Hashes a password using bcrypt."""
    salt = bcrypt.gensalt()
    hashed = bcrypt.hashpw(password.encode('utf-8'), salt)
    return hashed.decode('utf-8')

def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verifies a plain password against a bcrypt hash."""
    return bcrypt.checkpw(
        plain_password.encode('utf-8'), 
        hashed_password.encode('utf-8')
    )

# Dependency
def get_db():
    from database.db import SessionLocal
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def create_patient(db: Session, patient_data: schemas.PatientCreate):
    print(f"DEBUG: Processing patient data for {patient_data.email}", flush=True)
    
    if not patient_data.password or patient_data.password.strip() == "":
        print("ERROR: Received empty password in create_patient")
        raise ValueError("Password cannot be empty")

    try:
        db_patient = models.Patient(
            name=patient_data.name,
            email=patient_data.email,
            password_hash=hash_password(patient_data.password),
            age=patient_data.age,
            gender=patient_data.gender,
            incident_date=patient_data.incident_date,
            injury_type=patient_data.injury_type,
            injury_description=patient_data.injury_description,
            surgery_type=patient_data.surgery_type,
            surgery_date=patient_data.surgery_date,
            surgeon_name=patient_data.surgeon_name,
            baseline_pain=patient_data.baseline_pain,
            baseline_mobility=patient_data.baseline_mobility,
            existing_conditions=patient_data.existing_conditions,
            role=patient_data.role
        )
        db.add(db_patient)
        db.commit()
        db.refresh(db_patient)
        print(f"DEBUG: Successfully created patient with ID {db_patient.id}")
        return db_patient
    except Exception as e:
        import traceback
        with open("error_trace.log", "w") as f:
            f.write(traceback.format_exc())
        print(f"ERROR creating patient in DB: {str(e)}")
        db.rollback()
        raise e

def get_patient(db: Session, patient_id: int):
    return db.query(models.Patient).filter(models.Patient.id == patient_id).first()

def get_all_patients(db: Session):
    return db.query(models.Patient).all()

def get_patient_by_email(db: Session, email: str):
    return db.query(models.Patient).filter(models.Patient.email == email).first()

def log_weekly_report(db: Session, report_data: schemas.WeeklyCheckinRequest, completion_pct: float):
    db_report = models.WeeklyReport(
        patient_id=report_data.patient_id,
        week_number=report_data.week_number,
        pain_score=report_data.pain_score,
        mobility_score=report_data.mobility_score,
        exercise_completion_pct=completion_pct,
        completed_exercises=json.dumps(report_data.completed_exercises),
        patient_notes=report_data.patient_notes
    )
    db.add(db_report)
    
    # Update patient base states so the dashboard stays in sync
    patient = db.query(models.Patient).filter(models.Patient.id == report_data.patient_id).first()
    if patient:
        print(f"DEBUG: Updating patient {patient.id} stats: Pain {patient.baseline_pain}->{report_data.pain_score}, Mobility {patient.baseline_mobility}->{report_data.mobility_score}")
        patient.baseline_pain = report_data.pain_score
        patient.baseline_mobility = report_data.mobility_score
        
    db.commit()
    db.refresh(patient) # Ensure latest state is available for LLM
    db.refresh(db_report)
    return db_report

def get_patient_history(db: Session, patient_id: int):
    return db.query(models.WeeklyReport).filter(models.WeeklyReport.patient_id == patient_id).order_by(models.WeeklyReport.week_number.asc()).all()

def save_rehab_plan(db: Session, patient_id: int, week_number: int, plan_data: dict):
    existing = db.query(models.RehabPlan).filter(
        models.RehabPlan.patient_id == patient_id,
        models.RehabPlan.week_number == week_number
    ).all()
    
    if existing:
        print(f"DEBUG: Deleting {len(existing)} existing plans for patient {patient_id} week {week_number}")
        for ex in existing:
            db.delete(ex)
        db.commit()

    db_plan = models.RehabPlan(
        patient_id=patient_id,
        week_number=week_number,
        intensity_level=plan_data.get("intensity_level", "Moderate"),
        weekly_goals=json.dumps(plan_data.get("weekly_goals", [])),
        exercises_json=json.dumps(plan_data.get("exercises", [])),
        precautions=json.dumps(plan_data.get("precautions", [])),
        plan_text=json.dumps(plan_data)
    )
    db.add(db_plan)
    db.commit()
    db.refresh(db_plan)
    return db_plan

def get_rehab_plan(db: Session, patient_id: int, week: int):
    return db.query(models.RehabPlan).filter(
        models.RehabPlan.patient_id == patient_id, 
        models.RehabPlan.week_number == week
    ).first()

def get_latest_week(db: Session, patient_id: int) -> int:
    from sqlalchemy import func
    
    # Get max week from reports
    max_report = db.query(func.max(models.WeeklyReport.week_number)).filter(
        models.WeeklyReport.patient_id == patient_id
    ).scalar() or 0
    
    # Get max week from plans
    max_plan = db.query(func.max(models.RehabPlan.week_number)).filter(
        models.RehabPlan.patient_id == patient_id
    ).order_by(None).scalar() or 0
    
    latest = max(max_report, max_plan)
    print(f"DEBUG: get_latest_week for patient {patient_id} -> MaxReport: {max_report}, MaxPlan: {max_plan}, Result: {latest}")
    return latest

def get_all_plans(db: Session, patient_id: int):
    return db.query(models.RehabPlan).filter(
        models.RehabPlan.patient_id == patient_id
    ).order_by(models.RehabPlan.week_number.asc()).all()

def create_doctor(db: Session, doctor_data: schemas.DoctorCreate):
    db_doctor = models.Doctor(
        name=doctor_data.name,
        email=doctor_data.email,
        password_hash=hash_password(doctor_data.password)
    )
    db.add(db_doctor)
    db.commit()
    db.refresh(db_doctor)
    return db_doctor

def get_doctor_by_email(db: Session, email: str):
    return db.query(models.Doctor).filter(models.Doctor.email == email).first()

def get_doctor_by_name(db: Session, name: str):
    return db.query(models.Doctor).filter(models.Doctor.name == name).first()

def update_report_ml_data(db: Session, report_id: int, pct: float, status: str):
    report = db.query(models.WeeklyReport).filter(models.WeeklyReport.id == report_id).first()
    if report:
        report.ml_predicted_recovery_pct = pct
        report.ml_status = status
        db.commit()
        db.refresh(report)
    return report

def get_provider_summary(db: Session, doctor_name: str = None):
    query = db.query(models.Patient).filter(models.Patient.role == "patient")
    if doctor_name:
        # Robust matching: case-insensitive, strip whitespace, and handle 'Dr.' prefixes
        def normalize(name):
            if not name: return ""
            n = name.strip().lower()
            # Remove common prefixes to allow 'Dr. Sumit' to match 'Sumit'
            for prefix in ['dr.', 'dr ', 'prof.', 'prof ']:
                if n.startswith(prefix):
                    n = n[len(prefix):].strip()
            return n

        normalized_doctor = normalize(doctor_name)
        all_patients = query.all()
        patients = []
        for p in all_patients:
            if p.surgeon_name:
                normalized_p_surgeon = normalize(p.surgeon_name)
                # Match if one is contained in the other or they are equal after normalization
                if normalized_doctor and normalized_p_surgeon and (normalized_doctor == normalized_p_surgeon or normalized_doctor in normalized_p_surgeon or normalized_p_surgeon in normalized_doctor):
                    patients.append(p)
    else:
        patients = query.all()
    summary = []
    for p in patients:
        latest_report = db.query(models.WeeklyReport).filter(models.WeeklyReport.patient_id == p.id).order_by(models.WeeklyReport.week_number.desc()).first()
        
        recovery_pct = latest_report.ml_predicted_recovery_pct if latest_report and latest_report.ml_predicted_recovery_pct else 0.0
        current_week = latest_report.week_number if latest_report else 0
        
        # Advanced Risk Detection
        latest_reports = db.query(models.WeeklyReport).filter(models.WeeklyReport.patient_id == p.id).order_by(models.WeeklyReport.week_number.desc()).limit(3).all()
        
        risk_level = "Low"
        risk_factors = []
        
        if p.baseline_pain >= 7:
            risk_level = "High"
            risk_factors.append("Severe initial pain")
        elif p.baseline_pain >= 4:
            risk_level = "Moderate"

        if latest_reports:
            current = latest_reports[0]
            # Pain Spike Alert
            if len(latest_reports) > 1:
                prev = latest_reports[1]
                if current.pain_score >= prev.pain_score + 3:
                    risk_level = "High"
                    risk_factors.append("Acute pain spike")
            
            # Plateau Alert
            if len(latest_reports) >= 3:
                # If recovery % has changed less than 2% over 3 reports
                if abs(latest_reports[0].ml_predicted_recovery_pct - latest_reports[2].ml_predicted_recovery_pct) < 2:
                    risk_level = "Moderate" if risk_level == "Low" else risk_level
                    risk_factors.append("Recovery plateau detected")

        summary.append({
            "id": p.id,
            "name": p.name,
            "injury_type": p.injury_type,
            "current_week": current_week,
            "recovery_pct": recovery_pct,
            "pain_trend": "Stable", # Placeholder for trend logic
            "risk_level": risk_level,
            "risk_factors": risk_factors
        })
    return summary

def get_patient_clinical_detail(db: Session, patient_id: int):
    patient = get_patient(db, patient_id)
    if not patient:
        return None
    
    reports = get_patient_history(db, patient_id)
    latest_week = get_latest_week(db, patient_id)
    current_plan = get_rehab_plan(db, patient_id, latest_week + 1) or get_rehab_plan(db, patient_id, latest_week)
    
    # Re-calculate summary for consistent structure
    # Actually, let's just use the summary logic but for one patient
    temp_summary = get_provider_summary(db) # This is inefficient but ensures logic consistency for now
    p_summary = next((s for s in temp_summary if s["id"] == patient_id), None)
    
    history_data = []
    for r in reports:
        history_data.append(schemas.WeeklyDataPoint(
            week=r.week_number,
            pain_score=r.pain_score,
            mobility_score=r.mobility_score,
            ml_predicted_pct=r.ml_predicted_recovery_pct or 0.0,
            exercise_completion=r.exercise_completion_pct
        ))

    # Inline formatting to avoid circular import with routers.plans
    formatted_plan = None
    if current_plan:
        import json
        plan_dict = json.loads(current_plan.plan_text)
        formatted_plan = {
            "id": current_plan.id,
            "patient_id": current_plan.patient_id,
            "week_number": current_plan.week_number,
            "intensity_level": current_plan.intensity_level,
            "weekly_goals": json.loads(current_plan.weekly_goals),
            "exercises": json.loads(current_plan.exercises_json),
            "precautions": json.loads(current_plan.precautions),
            "seek_help_if": plan_dict.get("seek_help_if", []),
            "motivational_message": plan_dict.get("motivational_message", "Keep going!"),
            "physiotherapist_notes": plan_dict.get("physiotherapist_notes", "")
        }

    return {
        "summary": p_summary,
        "baseline_stats": {
            "age": patient.age,
            "gender": patient.gender,
            "injury_type": patient.injury_type,
            "surgery_type": patient.surgery_type,
            "baseline_pain": patient.baseline_pain,
            "baseline_mobility": patient.baseline_mobility
        },
        "history": history_data,
        "current_plan": formatted_plan,
        "risk_factors": p_summary.get("risk_factors", []) if p_summary else []
    }

def override_rehab_plan(db: Session, patient_id: int, week_number: int, override_data: schemas.PlanOverrideRequest):
    plan = get_rehab_plan(db, patient_id, week_number)
    if not plan:
        # If no plan exists for this week, we can't really "override" it, 
        # but for simplicity we'll create a dummy one or fail
        return None
    
    plan_dict = json.loads(plan.plan_text)
    
    if override_data.intensity_level is not None:
        plan.intensity_level = override_data.intensity_level
        plan_dict["intensity_level"] = override_data.intensity_level
        
    if override_data.weekly_goals is not None:
        plan.weekly_goals = json.dumps(override_data.weekly_goals)
        plan_dict["weekly_goals"] = override_data.weekly_goals
        
    if override_data.exercises is not None:
        exercises_list = [ex.dict() for ex in override_data.exercises]
        plan.exercises_json = json.dumps(exercises_list)
        plan_dict["exercises"] = exercises_list
        
    if override_data.precautions is not None:
        plan.precautions = json.dumps(override_data.precautions)
        plan_dict["precautions"] = override_data.precautions
        
    if override_data.physiotherapist_notes is not None:
        plan_dict["physiotherapist_notes"] = override_data.physiotherapist_notes
        
    plan.plan_text = json.dumps(plan_dict)
    db.commit()
    db.refresh(plan)
    return plan


def create_message(db: Session, msg_data: schemas.MessageCreate):
    doctor_id = msg_data.doctor_id
    
    # If it's a patient sending and no doctor_id provided, find the doctor via surgeon_name
    if msg_data.sender_role == "patient" and not doctor_id:
        patient = get_patient(db, msg_data.patient_id)
        if patient and patient.surgeon_name:
            doctor = get_doctor_by_name(db, patient.surgeon_name)
            if doctor:
                doctor_id = doctor.id
            else:
                # Fallback: maybe the surgeon_name doesn't match a doctor user exactly
                # Find any doctor as a fallback or return None
                doctor_id = db.query(models.Doctor.id).first() # Default to first doctor for demo
    
    db_msg = models.Message(
        patient_id=msg_data.patient_id,
        doctor_id=doctor_id or 1, # Default to 1 if not found
        sender_role=msg_data.sender_role,
        content=msg_data.content
    )
    db.add(db_msg)
    db.commit()
    db.refresh(db_msg)
    return db_msg


def get_messages(db: Session, patient_id: int):
    return db.query(models.Message).filter(models.Message.patient_id == patient_id).order_by(models.Message.created_at.asc()).all()
