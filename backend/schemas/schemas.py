from typing import List, Optional
from datetime import date, datetime
from pydantic import BaseModel, Field

class PatientBase(BaseModel):
    name: str
    email: str
    age: int
    gender: str
    incident_date: Optional[date] = None
    injury_type: str
    injury_description: Optional[str] = None
    surgery_type: Optional[str] = None
    surgery_date: Optional[date] = None
    surgeon_name: Optional[str] = None
    baseline_pain: int
    baseline_mobility: int
    existing_conditions: Optional[str] = None
    role: str = "patient"

class PatientCreate(PatientBase):
    password: str = Field(..., min_length=1)

class LoginRequest(BaseModel):
    email: str
    password: str

class PatientResponse(PatientBase):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

class WeeklyCheckinRequest(BaseModel):
    patient_id: int
    week_number: int
    pain_score: int = Field(ge=1, le=10)
    mobility_score: int = Field(ge=1, le=10)
    completed_exercises: List[str]
    patient_notes: Optional[str] = None

class ExerciseSchema(BaseModel):
    name: str
    description: str
    sets: int
    reps: Optional[int] = None
    duration_seconds: Optional[int] = None
    frequency: str
    difficulty: str
    precaution: str

class RehabPlanResponse(BaseModel):
    id: int
    patient_id: int
    week_number: int
    intensity_level: str
    weekly_goals: List[str]
    exercises: List[ExerciseSchema]
    precautions: List[str]
    seek_help_if: List[str]
    motivational_message: str
    physiotherapist_notes: str

class WeeklyCheckinResponse(BaseModel):
    report_id: int
    ml_predicted_recovery_pct: float
    ml_status: str
    estimated_weeks_remaining: int
    plan: RehabPlanResponse

class WeeklyDataPoint(BaseModel):
    week: int
    pain_score: int
    mobility_score: int
    ml_predicted_pct: float
    exercise_completion: float

class ProgressResponse(BaseModel):
    patient_id: int
    total_weeks: int
    current_recovery_pct: float
    avg_pain_reduction_per_week: float
    weekly_data: List[WeeklyDataPoint]
    insights: List[str]

class PatientSummary(BaseModel):
    id: int
    name: str
    injury_type: str
    current_week: int
    recovery_pct: float
    pain_trend: str # e.g., "Decreasing", "Stable", "Increasing"
    risk_level: str # e.g., "Low", "Moderate", "High"
    risk_factors: List[str] = []

class DoctorBase(BaseModel):
    name: str
    email: str

class DoctorCreate(DoctorBase):
    password: str

class DoctorResponse(DoctorBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

class PlanOverrideRequest(BaseModel):
    intensity_level: Optional[str] = None
    weekly_goals: Optional[List[str]] = None
    exercises: Optional[List[ExerciseSchema]] = None
    precautions: Optional[List[str]] = None
    physiotherapist_notes: Optional[str] = None

class PatientDetailedClinicalResponse(BaseModel):
    summary: PatientSummary
    baseline_stats: dict
    history: List[WeeklyDataPoint]
    current_plan: Optional[RehabPlanResponse] = None
    risk_factors: List[str]


class MessageCreate(BaseModel):
    patient_id: int
    doctor_id: Optional[int] = None
    sender_role: str
    content: str


class MessageResponse(BaseModel):
    id: int
    patient_id: int
    doctor_id: int
    sender_role: str
    content: str
    is_read: bool
    created_at: datetime

    class Config:
        from_attributes = True
