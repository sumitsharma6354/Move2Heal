import requests

def test_routes():
    base_url = "http://localhost:8001/api"
    
    # Test register doctor (POST)
    print("Testing POST /api/doctors/register...")
    try:
        resp = requests.post(f"{base_url}/doctors/register", json={
            "name": "Test Doctor",
            "email": "test@doctor.com",
            "password": "password123"
        })
        print(f"Status: {resp.status_code}")
        print(f"Body: {resp.text}")
    except Exception as e:
        print(f"Error: {e}")

    # Test login doctor (POST)
    print("\nTesting POST /api/doctors/login...")
    try:
        resp = requests.post(f"{base_url}/doctors/login", json={
            "email": "test@doctor.com",
            "password": "password123"
        })
        print(f"Status: {resp.status_code}")
        print(f"Body: {resp.text}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_routes()
