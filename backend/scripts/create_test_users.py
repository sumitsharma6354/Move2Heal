from database.db import SessionLocal
from database import crud
from schemas import schemas

def create_verified_users():
    db = SessionLocal()
    
    # Create test doctor
    doc_data = schemas.DoctorCreate(
        name="TestDoc",
        email="test_doctor@move2heal.com",
        password="password123"
    )
    try:
        doc = crud.create_doctor(db, doc_data)
        print(f"Created doctor: {doc.email}")
    except Exception as e:
        print(f"Doctor creation error (maybe exists): {e}")

    # Create test patient
    pat_data = schemas.PatientCreate(
        name="TestPat",
        email="test_patient@move2heal.com",
        password="password123",
        age=30,
        gender="Other",
        injury_type="Testing",
        baseline_pain=1,
        baseline_mobility=10,
        role="patient"
    )
    try:
        pat = crud.create_patient(db, pat_data)
        print(f"Created patient: {pat.email}")
    except Exception as e:
        print(f"Patient creation error (maybe exists): {e}")
        
    db.close()

if __name__ == "__main__":
    create_verified_users()
