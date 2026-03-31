import sqlite3
import bcrypt
from database.crud import verify_password
from database.db import SessionLocal
from database import models

def test_manual():
    db = SessionLocal()
    print("Searching for doctor rajat@gmail.com...")
    doc = db.query(models.Doctor).filter(models.Doctor.email == "rajat@gmail.com").first()
    if doc:
        print(f"Found doctor: {doc.name}")
        print(f"Stored hash: {doc.password_hash}")
        try:
            is_valid = verify_password("password123", doc.password_hash)
            print(f"Password 'password123' valid? {is_valid}")
        except Exception as e:
            print(f"Error during verification: {e}")
    else:
        print("Doctor not found")
        
    print("\nSearching for patient rohit@gmail.com...")
    pat = db.query(models.Patient).filter(models.Patient.email == "rohit@gmail.com").first()
    if pat:
        print(f"Found patient: {pat.name}")
        print(f"Stored hash: {pat.password_hash}")
        try:
            is_valid = verify_password("password123", pat.password_hash)
            print(f"Password 'password123' valid? {is_valid}")
        except Exception as e:
            print(f"Error during verification: {e}")
    else:
        print("Patient not found")
    db.close()

if __name__ == "__main__":
    test_manual()
