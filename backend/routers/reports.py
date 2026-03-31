from fastapi import APIRouter, Depends
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from database import crud
from utils.report_exporter import generate_patient_report

router = APIRouter()

@router.get("/{patient_id}/download")
def download_report(patient_id: int, db: Session = Depends(crud.get_db)):
    file_path = generate_patient_report(db, patient_id)
    return FileResponse(
        path=file_path,
        media_type="application/pdf",
        filename=f"RehabAI_Report_{patient_id}.pdf"
    )
