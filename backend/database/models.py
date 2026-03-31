from datetime import datetime
from sqlalchemy import Column, Integer, String, Date, DateTime, Float, ForeignKey, Text
from sqlalchemy.orm import relationship
from database.db import Base

class Patient(Base):
    __tablename__ = "patients"
    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String)
    email = Column(String, unique=True, index=True)
    password_hash = Column(String)
    age = Column(Integer)
    gender = Column(String)
    incident_date = Column(Date, nullable=True)
    injury_type = Column(String)
    injury_description = Column(Text, nullable=True)
    surgery_type = Column(String)
    surgery_date = Column(Date, nullable=True)
    surgeon_name = Column(String, nullable=True)
    baseline_pain = Column(Integer)
    baseline_mobility = Column(Integer)
    existing_conditions = Column(String, nullable=True)
    role = Column(String, default="patient")
    created_at = Column(DateTime, default=datetime.utcnow)
    
    weekly_reports = relationship("WeeklyReport", back_populates="patient")
    rehab_plans = relationship("RehabPlan", back_populates="patient")


class WeeklyReport(Base):
    __tablename__ = "weekly_reports"
    id = Column(Integer, primary_key=True, autoincrement=True)
    patient_id = Column(Integer, ForeignKey("patients.id"))
    week_number = Column(Integer)
    pain_score = Column(Integer)
    mobility_score = Column(Integer)
    exercise_completion_pct = Column(Float)
    completed_exercises = Column(String)     # JSON string of list
    patient_notes = Column(String, nullable=True)
    ml_predicted_recovery_pct = Column(Float, nullable=True)
    ml_status = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    patient = relationship("Patient", back_populates="weekly_reports")


class RehabPlan(Base):
    __tablename__ = "rehab_plans"
    id = Column(Integer, primary_key=True, autoincrement=True)
    patient_id = Column(Integer, ForeignKey("patients.id"))
    week_number = Column(Integer)
    plan_text = Column(Text, nullable=True)  # May store full JSON response or narrative
    exercises_json = Column(Text)            # JSON string 
    intensity_level = Column(String)
    precautions = Column(Text)               # JSON string list
    weekly_goals = Column(Text)              # JSON string list
    created_at = Column(DateTime, default=datetime.utcnow)
    
    patient = relationship("Patient", back_populates="rehab_plans")


class Doctor(Base):
    __tablename__ = "doctors"
    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    password_hash = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)


class Message(Base):
    __tablename__ = "messages"
    id = Column(Integer, primary_key=True, autoincrement=True)
    patient_id = Column(Integer, ForeignKey("patients.id"))
    doctor_id = Column(Integer, ForeignKey("doctors.id"))
    sender_role = Column(String) # 'patient' or 'doctor'
    content = Column(Text)
    is_read = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    patient = relationship("Patient")
    doctor = relationship("Doctor")
