from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from schemas import schemas
from schemas.schemas import DoctorCreate, DoctorResponse, LoginRequest, PatientSummary
from database import crud
from database.crud import get_db

router = APIRouter()

@router.get("/ping")
def ping_doctors():
    return {"message": "Doctors API is ALIVE and active!"}

@router.post("/register", response_model=DoctorResponse)
def register_doctor(doctor: DoctorCreate, db: Session = Depends(get_db)):
    db_doctor = crud.get_doctor_by_email(db, doctor.email)
    if db_doctor:
        raise HTTPException(status_code=400, detail="Email already registered")
    return crud.create_doctor(db, doctor)

@router.post("/login", response_model=DoctorResponse)
def login_doctor(request: LoginRequest, db: Session = Depends(get_db)):
    doctor = crud.get_doctor_by_email(db, request.email)
    if not doctor or not crud.verify_password(request.password, doctor.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    return doctor

@router.get("/patients/summary", response_model=List[PatientSummary])
def get_doctor_patient_summary(doctor_name: str, db: Session = Depends(get_db)):
    return crud.get_provider_summary(db, doctor_name=doctor_name)

@router.get("/patients/{patient_id}/detail", response_model=schemas.PatientDetailedClinicalResponse)
def get_patient_clinical_detail(patient_id: int, db: Session = Depends(get_db)):
    detail = crud.get_patient_clinical_detail(db, patient_id)
    if not detail:
        raise HTTPException(status_code=404, detail="Patient not found")
    return detail

@router.post("/patients/{patient_id}/override-plan")
def override_patient_plan(patient_id: int, week_number: int, override_data: schemas.PlanOverrideRequest, db: Session = Depends(get_db)):
    updated_plan = crud.override_rehab_plan(db, patient_id, week_number, override_data)
    if not updated_plan:
        raise HTTPException(status_code=404, detail="Plan to override not found for this week")
    return {"status": "success", "message": "Rehab plan adjusted by clinician"}
