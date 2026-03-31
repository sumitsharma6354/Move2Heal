import requests
import json

BASE_URL = "http://localhost:8000/api"

def test_clinical_flow():
    print("--- TESTING ADVANCED CLINICAL FLOW ---")
    
    # 1. Get Summary (to pick a patient)
    print("\n[1] Fetching Provider Summary...")
    resp = requests.get(f"{BASE_URL}/doctors/patients/summary?doctor_name=chatha")
    summary = resp.json()
    if not summary:
        print("Empty summary, creating test patient...")
        # (Already assumed we have data from previous steps like 'Mehtab')
        return
    
    patient_id = summary[0]["id"]
    patient_name = summary[0]["name"]
    print(f"Targeting Patient: {patient_name} (ID: {patient_id})")
    
    # 2. Get Detail
    print(f"\n[2] Fetching Detailed Clinical Data for {patient_name}...")
    resp = requests.get(f"{BASE_URL}/doctors/patients/{patient_id}/detail")
    detail = resp.json()
    print(f"Risk Profile: {detail['summary']['risk_level']}")
    print(f"Risk Factors: {detail['risk_factors']}")
    print(f"Current Plan Intensity: {detail['current_plan']['intensity_level'] if detail['current_plan'] else 'N/A'}")
    
    # 3. Override Plan
    if detail['current_plan']:
        week = detail['current_plan']['week_number']
        print(f"\n[3] Overriding Plan for Week {week}...")
        override_data = {
            "intensity_level": "Recovery Focus",
            "physiotherapist_notes": "MODIFIED BY CLINICIAN: Focus on isometric holds today."
        }
        resp = requests.post(
            f"{BASE_URL}/doctors/patients/{patient_id}/override-plan?week_number={week}",
            json=override_data
        )
        print(f"Override Response: {resp.status_code} - {resp.json()}")
        
        # 4. Verify Persistence
        print("\n[4] Verifying persistence...")
        resp = requests.get(f"{BASE_URL}/doctors/patients/{patient_id}/detail")
        updated_detail = resp.json()
        new_intensity = updated_detail['current_plan']['intensity_level']
        new_notes = updated_detail['current_plan']['physiotherapist_notes']
        # Depending on how it's stored, might be string or dict. 
        
        print(f"New Intensity: {new_intensity}")
        if new_intensity == "Recovery Focus":
            print("SUCCESS: Clinical override persisted.")
        else:
            print("FAILURE: Override did not persist.")

if __name__ == "__main__":
    test_clinical_flow()
