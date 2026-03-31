import sys
import os
sys.path.append(os.getcwd())
try:
    from main import app
    print("SUCCESS: App imported successfully")
except Exception as e:
    import traceback
    print(f"FAILURE: {e}")
    traceback.print_exc()
