import sys
import os
sys.path.append(os.getcwd())
def test_import(module_name):
    print(f"Testing {module_name}...")
    try:
        __import__(module_name)
        print(f"SUCCESS: {module_name}")
    except Exception as e:
        print(f"FAILURE: {module_name} -> {e}")

test_import("database.db")
test_import("database.crud")
test_import("routers.patients")
test_import("routers.chat")
test_import("main")
