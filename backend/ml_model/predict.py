import os
import pickle
import pandas as pd
from schemas.schemas import WeeklyCheckinRequest
from database.models import Patient

def load_model():
    model_path = "models/recovery_model.pkl"
    if os.path.exists(model_path):
        with open(model_path, "rb") as f:
            return pickle.load(f)
    return None

def predict_recovery(patient: Patient, checkin_data: WeeklyCheckinRequest) -> dict:
    model = load_model()
    
    # Simple fallback if model not loaded
    if not model:
        return {
            "predicted_recovery_pct": min(80.0, checkin_data.week_number * 10.0),
            "status": "On Track",
            "estimated_weeks_remaining": max(0, 12 - checkin_data.week_number),
            "confidence": "Low (No Model)"
        }
    
    # Map injury string to category 0-4
    injury_types = ['ACL Reconstruction', 'Meniscus Repair', 'Shoulder Dislocation', 
                    'Ankle Sprain (Grade III)', 'Hip Labral Tear']
    try:
        injury_idx = injury_types.index(patient.injury_type)
    except ValueError:
        injury_idx = 0
        
    completion_pct = len(checkin_data.completed_exercises) / 5.0 * 100
    
    # Construct input dataframe
    # age, injury_type_encoded, surgery_complexity, baseline_pain, baseline_mobility, 
    # week_number, current_pain, current_mobility, exercise_completion_pct
    input_data = pd.DataFrame([{
        'age': patient.age,
        'injury_type_encoded': injury_idx,
        'surgery_complexity': 5, # Mock complexity
        'baseline_pain': patient.baseline_pain,
        'baseline_mobility': patient.baseline_mobility,
        'week_number': checkin_data.week_number,
        'current_pain': checkin_data.pain_score,
        'current_mobility': checkin_data.mobility_score,
        'exercise_completion_pct': completion_pct
    }])
    print(f"DEBUG: Input DataFrame for Model:\n{input_data}")
    try:
        pred_pct = float(model.predict(input_data)[0])
        print(f"DEBUG: Model prediction success: {pred_pct}")
    except Exception as e:
        print(f"CRITICAL MODEL PREDICTION ERROR: {str(e)}")
        raise e
        
    pred_pct = max(0.0, min(100.0, pred_pct))
    
    status = "On Track"
    if pred_pct > checkin_data.week_number * 8.0:
        status = "Ahead of Schedule"
    elif pred_pct < checkin_data.week_number * 5.0:
        status = "Behind Schedule"
        
    estimated_weeks = int((100 - pred_pct) / max(1, (pred_pct / max(1, checkin_data.week_number))))
    
    return {
        "predicted_recovery_pct": round(pred_pct, 1),
        "status": status,
        "estimated_weeks_remaining": max(0, estimated_weeks),
        "confidence": "High"
    }

def get_milestone_for_week(week: int, injury_type: str) -> str:
    milestones = {
        1: "Initial Assessment & Swelling Control",
        2: "Gentle Range of Motion",
        3: "Weight Bearing (Partial)",
        4: "Mobility Phase",
        5: "Strengthening (Isometrics)",
        6: "Strength (Current)",
        7: "Balance & Proprioception",
        8: "Light Functional Activity",
        9: "Agility Phase",
        10: "Sport/Activity Specific Drills",
        11: "Return to Activity Prep",
        12: "Full Recovery"
    }
    return milestones.get(week, f"Maintenance Phase (Week {week})")
