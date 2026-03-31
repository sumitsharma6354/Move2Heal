from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database.crud import get_db
from database import crud
from schemas import schemas
from pydantic import BaseModel
from typing import List, Optional
import os
from openai import OpenAI # Assuming OpenAI is used, or a similar LLM interface

router = APIRouter()

class ChatRequest(BaseModel):
    patient_id: int
    message: str

class ChatResponse(BaseModel):
    reply: str

@router.post("/ask", response_model=ChatResponse)
async def ask_move2heal(request: ChatRequest, db: Session = Depends(get_db)):
    patient = crud.get_patient(db, request.patient_id)
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    
    # Get context: Latest plan and progress
    latest_plan = crud.get_rehab_plan(db, request.patient_id, crud.get_latest_week(db, request.patient_id))
    history = crud.get_patient_history(db, request.patient_id)
    
    # Contextual prompt for Groq
    prompt = f"""
    You are the 'Move2Heal' Clinical AI Assistant. 
    Patient Context:
    - Name: {patient.name}
    - Injury: {patient.injury_type}
    - Details: {patient.injury_description}
    - Current Plan: {latest_plan.plan_text if latest_plan else 'No plan generated yet.'}
    
    User Message: "{request.message}"
    
    Provide a professional, supportive, and clinical-grade response based ONLY on Move2Heal protocols. 
    If they ask about pain or medicine, emphasize consulting their doctor for prescriptions but offer protocol-based advice (like R.I.C.E or specific exercises in their plan). 
    Stay in character as 'Move2Heal assistant'. Keep responses concise (max 3 sentences).
    """

    try:
        from langchain_groq import ChatGroq
        model = "llama-3.3-70b-versatile"
        print(f"DEBUG: Using Groq model: {model}", flush=True)
        llm = ChatGroq(temperature=0.3, model_name=model, groq_api_key=os.getenv("GROQ_API_KEY"))
        response = llm.invoke(prompt)
        reply = response.content
    except Exception as e:
        print(f"Groq Error: {e}")
        # Fallback logic if Groq fails
        reply = f"Hello {patient.name.split()[0]}, I'm analyzing your {patient.injury_type} recovery. "
        if "pain" in request.message.lower():
            reply += "Discomfort is expected, but please track the intensity. If it's sharp, pause and rest."
        else:
            reply += "Your current protocol is designed for optimal healing. Keep up the consistency!"
        
    return {"reply": reply}


@router.post("/doctor/send", response_model=schemas.MessageResponse)
async def send_message_to_doctor(msg: schemas.MessageCreate, db: Session = Depends(get_db)):
    return crud.create_message(db, msg)


@router.get("/doctor/messages/{patient_id}", response_model=List[schemas.MessageResponse])
async def get_doctor_messages(patient_id: int, db: Session = Depends(get_db)):
    return crud.get_messages(db, patient_id)
