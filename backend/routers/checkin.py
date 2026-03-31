from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from schemas.schemas import WeeklyCheckinRequest, WeeklyCheckinResponse
from database import crud
from ml_model.predict import predict_recovery
from genai.planner import generate_rehab_plan

router = APIRouter()

@router.post("/submit", response_model=WeeklyCheckinResponse)
async def submit_checkin(
    checkin: WeeklyCheckinRequest, 
    db: Session = Depends(crud.get_db)
):
    patient = crud.get_patient(db, checkin.patient_id)
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")

    # 1. Calculate completion percentage
    completion_pct = len(checkin.completed_exercises) / 5.0 * 100

    # 2. Run ML prediction
    try:
        ml_result = predict_recovery(patient, checkin)
    except Exception as e:
        print(f"Error in ML Prediction: {str(e)}")
        # Fallback ML result to avoid crashing the whole flow
        ml_result = {
            "predicted_recovery_pct": 50.0,
            "status": "Safe Mode",
            "estimated_weeks_remaining": 6
        }

    # 3. Save weekly report to DB
    report = crud.log_weekly_report(db, checkin, completion_pct)

    # 4. Update report with ML data
    try:
        crud.update_report_ml_data(
            db, report.id, 
            ml_result["predicted_recovery_pct"], 
            ml_result["status"]
        )
    except Exception as e:
        print(f"Error updating ML report data: {str(e)}")

    # 5. Generate LangChain rehab plan
    try:
        plan = await generate_rehab_plan(
            db, checkin.patient_id, checkin, ml_result
        )
        return WeeklyCheckinResponse(
            report_id=report.id,
            ml_predicted_recovery_pct=ml_result["predicted_recovery_pct"],
            ml_status=ml_result["status"],
            estimated_weeks_remaining=ml_result["estimated_weeks_remaining"],
            plan=plan
        )
    except Exception as e:
        import traceback
        print(f"CRITICAL ERROR in AI generation: {str(e)}")
        print(traceback.format_exc())
        raise HTTPException(status_code=500, detail=f"AI Generation Error: {str(e)}")
