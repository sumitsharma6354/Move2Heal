import requests
import sys

email = sys.argv[1] if len(sys.argv) > 1 else "rohit@gmail.com"
password = sys.argv[2] if len(sys.argv) > 2 else "123456"

url = "http://localhost:8000/api/patients/login"
payload = {"email": email, "password": password}

try:
    response = requests.post(url, json=payload)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
except Exception as e:
    print(f"Error: {e}")
