import os
import json
import asyncio
from langchain_core.prompts import PromptTemplate
from langchain_groq import ChatGroq
from genai.prompts import REHAB_PLAN_PROMPT
from database import crud
from schemas import schemas
from sqlalchemy.orm import Session
from dotenv import load_dotenv

load_dotenv()

def get_llm():
    groq_api_key = os.getenv("GROQ_API_KEY")
    if groq_api_key:
        try:
            return ChatGroq(
                model="llama-3.3-70b-versatile",
                temperature=0.7,
                groq_api_key=groq_api_key
            )
        except Exception as e:
            print(f"Groq API error: {e}. Falling back to mock generator.")
    return None

async def generate_rehab_plan(db: Session, patient_id: int, checkin: schemas.WeeklyCheckinRequest, ml_result: dict) -> dict:
    patient = crud.get_patient(db, patient_id)
    completion_pct = len(checkin.completed_exercises) / 5.0 * 100
    
    llm = get_llm()
    
    if llm:
        prompt = PromptTemplate(
            input_variables=["age", "injury", "injury_description", "surgery_date", "week_number", "pain_score", "mobility_score", "completion_pct", "notes", "conditions", "ml_status", "ml_pct"],
            template=REHAB_PLAN_PROMPT
        )
        
        chain = prompt | llm
        
        try:
            # The frontend already increments the week number (e.g., if current is 1, it sends 2)
            target_week = checkin.week_number
            
            import time
            entropy = time.time()  # Force variation
            
            raw_response = await asyncio.to_thread(
                chain.invoke,
                {
                    "age": patient.age,
                    "injury": patient.injury_type,
                    "injury_description": patient.injury_description or "None",
                    "surgery_date": str(patient.surgery_date),
                    "week_number": target_week,
                    "pain_score": checkin.pain_score,
                    "mobility_score": checkin.mobility_score,
                    "completion_pct": round(completion_pct),
                    "notes": f"{checkin.patient_notes or 'None'}. (System Entropy: {entropy}). IMPORTANT: Suggest different exercises than previous weeks if possible.",
                    "conditions": patient.existing_conditions or "None",
                    "ml_status": ml_result["status"],
                    "ml_pct": ml_result["predicted_recovery_pct"]
                }
            )
            
            # Extract string from AIMessage
            content_str = getattr(raw_response, 'content', str(raw_response))
            
            # Clean up response to get JSON
            print(f"DEBUG: Raw Content from Groq: {content_str}")
            start_idx = content_str.find("{")
            end_idx = content_str.rfind("}")
            if start_idx == -1 or end_idx == -1:
                raise ValueError("AI response did not contain a valid JSON object")
                
            json_str = content_str[start_idx:end_idx+1]
            plan_dict = json.loads(json_str)
            db_plan = crud.save_rehab_plan(db, patient_id, target_week, plan_dict)
            return _format_plan_response(db_plan)
            
        except Exception as e:
            print(f"AI GENERATION FAILED: {str(e)}")
            import traceback
            traceback.print_exc()
            # User wants AI ONLY, so we raise the error instead of falling back to mock
            raise Exception(f"AI exercise generation failed: {str(e)}")
            
    else:
        raise Exception("LLM engine is not available. Please check environment variables (GROQ_API_KEY).")

async def generate_initial_rehab_plan(db: Session, patient_id: int) -> dict:
    """Generates the very first plan (Week 1) for a new patient."""
    patient = crud.get_patient(db, patient_id)
    if not patient:
        raise ValueError("Patient not found")
        
    llm = get_llm()
    week_number = 1
    
    if llm:
        prompt = PromptTemplate(
            input_variables=["age", "injury", "injury_description", "surgery_date", "week_number", "pain_score", "mobility_score", "completion_pct", "notes", "conditions", "ml_status", "ml_pct"],
            template=REHAB_PLAN_PROMPT
        )
        
        chain = prompt | llm
        
        try:
            raw_response = await asyncio.to_thread(
                chain.invoke,
                {
                    "age": patient.age,
                    "injury": patient.injury_type,
                    "injury_description": patient.injury_description or "None",
                    "surgery_date": str(patient.surgery_date),
                    "week_number": week_number,
                    "pain_score": patient.baseline_pain,
                    "mobility_score": patient.baseline_mobility,
                    "completion_pct": 0, # Initial plan
                    "notes": "None",
                    "conditions": patient.existing_conditions or "None",
                    "ml_status": "Initial Assessment",
                    "ml_pct": 0
                }
            )
            
            # Extract string from AIMessage
            content_str = getattr(raw_response, 'content', str(raw_response))
            
            # Clean up response to get JSON
            print(f"DEBUG Initial: Raw Content from Groq: {content_str}")
            start_idx = content_str.find("{")
            end_idx = content_str.rfind("}")
            if start_idx == -1 or end_idx == -1:
                raise ValueError("Initial AI response did not contain a valid JSON object")
                
            json_str = content_str[start_idx:end_idx+1]
            plan_dict = json.loads(json_str)
            db_plan = crud.save_rehab_plan(db, patient_id, 1, plan_dict)
            return _format_plan_response(db_plan)
            
        except Exception as e:
            print(f"INITIAL AI GENERATION FAILED: {str(e)}")
            import traceback
            traceback.print_exc()
            # User wants AI ONLY
            raise Exception(f"Failed to generate initial AI plan: {str(e)}")
            
    else:
        raise Exception("LLM engine is not available for initial plan.")

def _format_plan_response(db_plan):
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
        "motivational_message": plan_dict.get("motivational_message", "You're doing great! Keep it up."),
        "physiotherapist_notes": plan_dict.get("physiotherapist_notes", "Standard progression applied.")
    }

def get_mock_plan(week_number: int, injury_type: str = "General"):
    is_shoulder = "shoulder" in (injury_type or "").lower()
    
    if is_shoulder:
        exercises = [
            {
              "name": "[MOCK] Pendulum Exercises",
              "description": "Lean forward and let your arm hang down. Gently swing it in circles.",
              "sets": 3,
              "reps": 10,
              "duration_seconds": 0,
              "frequency": "Daily",
              "difficulty": "Easy",
              "precaution": "Do not use heavy weights"
            },
            {
              "name": "Shoulder Blade Squeezes",
              "description": "Squeeze your shoulder blades together as if trying to hold a pencil between them.",
              "sets": 3,
              "reps": 15,
              "duration_seconds": 0,
              "frequency": "2x Daily",
              "difficulty": "Easy",
              "precaution": "Avoid shrugging shoulders"
            },
            {
              "name": "Wall Crawls",
              "description": "Slowly crawl your fingers up a wall to increase overhead range.",
              "sets": 3,
              "reps": 5,
              "duration_seconds": 0,
              "frequency": "Daily",
              "difficulty": "Moderate",
              "precaution": "Stop at the point of pain"
            },
            {
              "name": "Internal Rotation Stretch",
              "description": "Using a towel, gently pull the affected arm behind your back.",
              "sets": 2,
              "reps": 10,
              "duration_seconds": 0,
              "frequency": "Daily",
              "difficulty": "Moderate",
              "precaution": "Gentle tension only"
            },
            {
              "name": "Isometric External Rotation",
              "description": "Press the back of your hand against a wall without moving the shoulder.",
              "sets": 3,
              "reps": 10,
              "duration_seconds": 5,
              "frequency": "Daily",
              "difficulty": "Moderate",
              "precaution": "Hold for 5 seconds"
            }
        ]
        goals = ["Restore glenohumeral mobility", "Stabilize scapula", "Manage subacromial inflammation"]
    else:
        exercises = [
            {
              "name": "[MOCK] Quadriceps Set",
              "description": "Focus on full knee extension and isometric contraction of the thigh.",
              "sets": 3,
              "reps": 12,
              "duration_seconds": 0,
              "frequency": "3x Daily",
              "difficulty": "Easy",
              "precaution": "Don't hold breath"
            },
            {
              "name": "Heel Slides",
              "description": "Gently slide heel toward buttocks, maintaining floor contact.",
              "sets": 2,
              "reps": 15,
              "duration_seconds": 0,
              "frequency": "3x Daily",
              "difficulty": "Moderate",
              "precaution": "Push to tolerance, not pain"
            },
            {
              "name": "Straight Leg Raise",
              "description": "Lift leg 6 inches while keeping knee locked straight.",
              "sets": 3,
              "reps": 10,
              "duration_seconds": 0,
              "frequency": "2x Daily",
              "difficulty": "Hard",
              "precaution": "Maintain back flat on ground"
            },
            {
              "name": "Ankle Pumps",
              "description": "Rapidly flex and extend ankles to improve circulation.",
              "sets": 1,
              "reps": 30,
              "duration_seconds": 0,
              "frequency": "Every Hour",
              "difficulty": "Easy",
              "precaution": "None"
            },
            {
              "name": "Wall Squats",
              "description": "Slide back down wall to 45 deg, hold, return.",
              "sets": 3,
              "reps": 10,
              "duration_seconds": 0,
              "frequency": "Daily",
              "difficulty": "Hard",
              "precaution": "Weights in heels, knees behind toes"
            }
        ]
        goals = [f"Improve mobility for week {week_number}", "Reduce swelling", "Achieve 90 deg flexion"]

    return {
      "weekly_goals": goals,
      "intensity_level": "Moderate",
      "exercises": exercises,
      "precautions": ["Stop if sharp pain", "Avoid prolonged standing" if not is_shoulder else "Avoid heavy lifting"],
      "seek_help_if": ["Excessive swelling", "Calf pain", "Fever"],
      "motivational_message": f"Week {week_number} is crucial. We adapt this plan just for you!",
      "physiotherapist_notes": "Patient is progressing as expected. Gradual increase in resistance next."
    }
