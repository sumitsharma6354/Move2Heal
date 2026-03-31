from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from schemas.schemas import ProgressResponse
from database import crud
from utils.helpers import build_progress_response

router = APIRouter()

@router.get("/{patient_id}", response_model=ProgressResponse)
def get_progress(patient_id: int, db: Session = Depends(crud.get_db)):
    history = crud.get_patient_history(db, patient_id)
    return build_progress_response(patient_id, history)
