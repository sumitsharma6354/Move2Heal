from main import app
from fastapi.testclient import TestClient

client = TestClient(app)

print("Testing Patient Login...")
try:
    response = client.post("/api/patients/login", json={"email": "rohit@gmail.com", "password": "password123"})
    print(f"Status: {response.status_code}")
    print(f"Body: {response.text}")
except Exception as e:
    import traceback
    print(f"Exception: {e}")
    traceback.print_exc()

print("\nTesting Doctor Login...")
try:
    response = client.post("/api/doctors/login", json={"email": "clinic@gmail.com", "password": "password123"})
    print(f"Status: {response.status_code}")
    print(f"Body: {response.text}")
except Exception as e:
    import traceback
    print(f"Exception: {e}")
    traceback.print_exc()
