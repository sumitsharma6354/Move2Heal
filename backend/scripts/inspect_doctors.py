import sys
import os

# Add current dir to path
sys.path.append(os.getcwd())

try:
    from routers import doctors
    print(f"Doctors module: {doctors}")
    print(f"Router object: {doctors.router}")
    print(f"Routes found: {[r.path for r in doctors.router.routes]}")
    for r in doctors.router.routes:
        print(f"  - {r.methods} {r.path}")
except Exception as e:
    print(f"Error: {e}")
