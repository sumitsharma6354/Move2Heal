import sys
import os
sys.path.append(os.getcwd())

print("Testing database.db...")
import database.db
print("OK")

print("Testing database.models...")
import database.models
print("OK")

print("Testing database.crud...")
import database.crud
print("OK")

print("Testing routers.patients...")
from routers import patients
print("OK")

print("Testing routers.doctors...")
from routers import doctors
print("OK")

print("Testing routers.checkin...")
from routers import checkin
print("OK")

print("Testing routers.plans...")
from routers import plans
print("OK")

print("Testing routers.progress...")
from routers import progress
print("OK")

print("Testing routers.reports...")
from routers import reports
print("OK")

print("Testing routers.chat...")
from routers import chat
print("OK")

print("Import test FINISHED")
