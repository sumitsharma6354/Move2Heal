import json
from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import func
from sqlalchemy.orm import Session
from schemas.schemas import RehabPlanResponse
from database import crud
from database.models import WeeklyReport, RehabPlan
from genai.planner import generate_initial_rehab_plan
import logging

logger = logging.getLogger(__name__)

router = APIRouter()

def _format_db_plan(db_plan):
    plan_dict = json.loads(db_plan.plan_text)
    return {
        "id": db_plan.id,
        "patient_id": db_plan.patient_id,
        "week_number": db_plan.week_number,
        "intensity_level": db_plan.intensity_level,
        "weekly_goals": json.loads(db_plan.weekly_goals),
        "exercises": json.loads(db_plan.exercises_json),
        "precautions": json.loads(db_plan.precautions),
        "seek_help_if": plan_dict.get("seek_help_if", []),
        "motivational_message": plan_dict.get("motivational_message", "Keep going!"),
        "physiotherapist_notes": plan_dict.get("physiotherapist_notes", "")
    }

@router.get("/{patient_id}/week/{week_number}", response_model=RehabPlanResponse)
def get_plan(patient_id: int, week_number: int, db: Session = Depends(crud.get_db)):
    plan = crud.get_rehab_plan(db, patient_id, week_number)
    if not plan:
        raise HTTPException(status_code=404, detail="Plan not found")
    return _format_db_plan(plan)

@router.get("/{patient_id}/current", response_model=RehabPlanResponse)
def get_current_plan(patient_id: int, db: Session = Depends(crud.get_db)):
    try:
        # 1. Determine what week they SHOULD be on based on their check-ins
        max_report = db.query(func.max(WeeklyReport.week_number)).filter(
            WeeklyReport.patient_id == patient_id
        ).scalar() or 0
        
        target_week = max_report + 1
        print(f"DEBUG: Dashboard fetching plan for Patient {patient_id}, Target Week {target_week}")
        
        # 2. Try to get the plan for exactly that week
        plan = crud.get_rehab_plan(db, patient_id, target_week)
        
        # 3. If no plan for target_week, fall back to the absolute latest plan they have
        if not plan:
            print(f"DEBUG: No plan for week {target_week}, falling back to latest.")
            plan = db.query(RehabPlan).filter(
                RehabPlan.patient_id == patient_id
            ).order_by(RehabPlan.week_number.desc()).first()
            
        if not plan:
            print(f"DEBUG: No plans found for patient {patient_id}")
            raise HTTPException(status_code=404, detail="No plans available")
            
        return _format_db_plan(plan)
    except Exception as e:
        print(f"ERROR in get_current_plan: {str(e)}")
        import traceback
        traceback.print_exc()
        if isinstance(e, HTTPException):
            raise e
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/{patient_id}/all", response_model=List[RehabPlanResponse])
def get_all_patient_plans(patient_id: int, db: Session = Depends(crud.get_db)):
    plans = crud.get_all_plans(db, patient_id)
    return [_format_db_plan(p) for p in plans]

@router.post("/{patient_id}/generate-initial", response_model=RehabPlanResponse)
async def generate_initial_plan(patient_id: int, db: Session = Depends(crud.get_db)):
    # Check if plan already exists for week 1
    existing_plan = crud.get_rehab_plan(db, patient_id, 1)
    if existing_plan:
        return _format_db_plan(existing_plan)
    
    try:
        plan = await generate_initial_rehab_plan(db, patient_id)
        return plan
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
