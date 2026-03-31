import os
import json
from fpdf import FPDF
from database import crud
from sqlalchemy.orm import Session

def generate_patient_report(db: Session, patient_id: int) -> str:
    patient = crud.get_patient(db, patient_id)
    history = crud.get_patient_history(db, patient_id)
    plans = crud.get_all_plans(db, patient_id)
    
    # Setup FPDF
    pdf = FPDF()
    pdf.set_auto_page_break(auto=True, margin=15)
    
    # PAGE 1: Cover Page
    pdf.add_page()
    pdf.set_font("Arial", 'B', 24)
    pdf.set_text_color(13, 150, 139) # Teal Primary
    pdf.cell(0, 20, "RehabAI", ln=True, align='C')
    
    pdf.set_font("Arial", 'B', 16)
    pdf.set_text_color(50, 50, 50)
    pdf.cell(0, 10, "Physiotherapy Progress Report", ln=True, align='C')
    
    pdf.ln(20)
    pdf.set_font("Arial", '', 12)
    pdf.cell(0, 8, f"Patient Name: {patient.name}", ln=True)
    pdf.cell(0, 8, f"Age: {patient.age} | Gender: {patient.gender}", ln=True)
    pdf.cell(0, 8, f"Injury: {patient.injury_type}", ln=True)
    pdf.cell(0, 8, f"Surgery Date: {patient.surgery_date}", ln=True)
    
    pdf.line(10, pdf.get_y()+5, 200, pdf.get_y()+5)
    
    # Overall Recovery calculation
    recovery_pct = history[-1].ml_predicted_recovery_pct if history else 0
    pdf.ln(15)
    pdf.set_font("Arial", 'B', 14)
    pdf.cell(0, 10, "Summary", ln=True)
    pdf.set_font("Arial", '', 12)
    pdf.cell(0, 8, f"Baseline Pain: {patient.baseline_pain}/10 -> Current: {history[-1].pain_score if history else 'N/A'}/10", ln=True)
    pdf.cell(0, 8, f"Estimated Recovery: {recovery_pct:.1f}%", ln=True)
    
    # PAGE 2+: Weekly Plans
    for plan in plans:
        pdf.add_page()
        pdf.set_font("Arial", 'B', 14)
        pdf.set_text_color(13, 150, 139)
        pdf.cell(0, 10, f"Week {plan.week_number} Plan", ln=True)
        
        # Details
        pdf.set_font("Arial", '', 12)
        pdf.set_text_color(0, 0, 0)
        
        goals = json.loads(plan.weekly_goals)
        pdf.cell(0, 8, "Weekly Goals:", ln=True)
        pdf.set_font("Arial", '', 10)
        for g in goals:
            pdf.cell(0, 6, f"- {g}", ln=True)
            
        pdf.ln(5)
        pdf.set_font("Arial", 'B', 12)
        pdf.cell(0, 8, "Exercises:", ln=True)
        
        pdf.set_font("Arial", '', 10)
        exercises = json.loads(plan.exercises_json)
        for ex in exercises:
            pdf.cell(0, 6, f"- {ex.get('name')} | Sets: {ex.get('sets')} x Reps: {ex.get('reps', 'time')}", ln=True)
            
        pdf.ln(5)
        pdf.set_font("Arial", 'I', 10)
        pdf.set_text_color(100, 100, 100)
        # Parse notes properly 
        notes = "Patient plan adapted by RehabAI." 
        if plan.plan_text:
            pd = json.loads(plan.plan_text)
            notes = pd.get("physiotherapist_notes", notes)
        
        pdf.multi_cell(0, 6, f"Doctor Notes: {notes}")
    
    os.makedirs("outputs", exist_ok=True)
    file_path = f"outputs/RehabAI_Report_{patient_id}.pdf"
    pdf.output(file_path)
    return file_path
