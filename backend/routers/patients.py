from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from schemas.schemas import PatientCreate, PatientResponse, LoginRequest, PatientSummary
from database import crud
from database.crud import get_db

router = APIRouter()

@router.post("/", response_model=PatientResponse, status_code=201)
def create_new_patient(patient: PatientCreate, db: Session = Depends(get_db)):
    db_patient = crud.get_patient_by_email(db, patient.email)
    if db_patient:
        raise HTTPException(status_code=400, detail="Email already registered")
    print(f"DEBUG: Receiving patient registration for: {patient.email}", flush=True)
    return crud.create_patient(db, patient)

@router.get("/{patient_id}", response_model=PatientResponse)
def read_patient(patient_id: int, db: Session = Depends(get_db)):
    patient = crud.get_patient(db, patient_id)
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    return patient

@router.get("/", response_model=List[PatientResponse])
def read_all_patients(db: Session = Depends(get_db)):
    return crud.get_all_patients(db)

@router.post("/login", response_model=PatientResponse)
def login(request: LoginRequest, db: Session = Depends(get_db)):
    patient = crud.get_patient_by_email(db, request.email)
    if not patient or not crud.verify_password(request.password, patient.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    return patient
