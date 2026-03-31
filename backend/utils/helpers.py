def build_progress_response(patient_id: int, history: list) -> dict:
    if not history:
        return {
            "patient_id": patient_id,
            "total_weeks": 0,
            "current_recovery_pct": 0,
            "avg_pain_reduction_per_week": 0,
            "weekly_data": [],
            "insights": ["No data available yet."]
        }
        
    total_weeks = len(history)
    current_recovery = history[-1].ml_predicted_recovery_pct or 0.0
    
    # Calculate pain reduction avg
    pain_scores = [h.pain_score for h in history]
    if len(pain_scores) > 1:
        total_reduction = pain_scores[0] - pain_scores[-1]
        avg_pain_reduction = total_reduction / (total_weeks - 1)
    else:
        avg_pain_reduction = 0.0
        
    weekly_data = []
    for h in history:
        weekly_data.append({
            "week": h.week_number,
            "pain_score": h.pain_score,
            "mobility_score": h.mobility_score,
            "ml_predicted_pct": h.ml_predicted_recovery_pct or 0.0,
            "exercise_completion": h.exercise_completion_pct or 0.0
        })
        
    insights = [
        "Patient is demonstrating consistent nerve response." if avg_pain_reduction > 1 else "Pain levels are stabilizing.",
        "Activity tolerance shows steady improvement." if current_recovery > 50 else "Focusing on gentle mobility limits."
    ]
        
    return {
        "patient_id": patient_id,
        "total_weeks": total_weeks,
        "current_recovery_pct": current_recovery,
        "avg_pain_reduction_per_week": float(avg_pain_reduction),
        "weekly_data": weekly_data,
        "insights": insights
    }
