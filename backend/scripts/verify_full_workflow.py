import requests
import json

BASE_URL = "http://localhost:8000/api"

def test_workflow():
    print("--- STARTING WORKFLOW VERIFICATION ---")
    
    # 1. Register Doctor
    doc_email = f"dr.test_{json.dumps(requests.get('https://api.dicebear.com/7.x/notionists/svg?seed=time').status_code)}@hospital.com" # Just a random email
    # Let's use a more stable random email
    import time
    timestamp = int(time.time())
    doc_email = f"dr.house_{timestamp}@hospital.com"
    doc_name = f"Dr. House {timestamp}"
    
    print(f"1. Registering Doctor: {doc_name} ({doc_email})")
    doc_reg = requests.post(f"{BASE_URL}/doctors/register", json={
        "name": doc_name,
        "email": doc_email,
        "password": "password123"
    })
    print(f"Status: {doc_reg.status_code}")
    assert doc_reg.status_code == 200
    
    # 2. Register Patient 1 for Dr. House
    p1_email = f"patient1_{timestamp}@gmail.com"
    print(f"2. Registering Patient 1 for {doc_name}: {p1_email}")
    p1_reg = requests.post(f"{BASE_URL}/patients/", json={
        "name": "Patient One",
        "email": p1_email,
        "password": "password123",
        "age": 40,
        "gender": "Male",
        "injury_type": "ACL",
        "baseline_pain": 5,
        "baseline_mobility": 5,
        "surgeon_name": doc_name,
        "role": "patient"
    })
    print(f"Status: {p1_reg.status_code}")
    assert p1_reg.status_code == 201
    
    # 3. Register Patient 2 for Dr. House
    p2_email = f"patient2_{timestamp}@gmail.com"
    print(f"3. Registering Patient 2 for {doc_name}: {p2_email}")
    p2_reg = requests.post(f"{BASE_URL}/patients/", json={
        "name": "Patient Two",
        "email": p2_email,
        "password": "password123",
        "age": 35,
        "gender": "Female",
        "injury_type": "Knee",
        "baseline_pain": 3,
        "baseline_mobility": 7,
        "surgeon_name": f"  {doc_name.upper()}  ", # Test robust matching
        "role": "patient"
    })
    print(f"Status: {p2_reg.status_code}")
    assert p2_reg.status_code == 201
    
    # 4. Register Patient 3 for a DIFFERENT doctor
    p3_email = f"patient3_{timestamp}@gmail.com"
    print(f"4. Registering Patient 3 for Dr. Smith: {p3_email}")
    p3_reg = requests.post(f"{BASE_URL}/patients/", json={
        "name": "Patient Three",
        "email": p3_email,
        "password": "password123",
        "age": 50,
        "gender": "Male",
        "injury_type": "Shoulder",
        "baseline_pain": 8,
        "baseline_mobility": 2,
        "surgeon_name": "Dr. Smith",
        "role": "patient"
    })
    print(f"Status: {p3_reg.status_code}")
    assert p3_reg.status_code == 201
    
    # 5. Login as Doctor and check Summary
    print(f"5. Checking Patient Summary for {doc_name}")
    summary_req = requests.get(f"{BASE_URL}/doctors/patients/summary", params={"doctor_name": doc_name})
    print(f"Status: {summary_req.status_code}")
    assert summary_req.status_code == 200
    summary = summary_req.json()
    print(f"Found {len(summary)} patients")
    for p in summary:
        print(f" - {p['name']} ({p['injury_type']})")
    
    # Should only see Patient One and Patient Two
    names = [p['name'] for p in summary]
    assert "Patient One" in names
    assert "Patient Two" in names
    assert "Patient Three" not in names
    
    print("\n--- WORKFLOW VERIFICATION SUCCESSFUL ---")

if __name__ == "__main__":
    try:
        test_workflow()
    except Exception as e:
        print(f"\nFAILURE: {e}")
        import traceback
        traceback.print_exc()
