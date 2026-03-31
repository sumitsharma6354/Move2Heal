import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from dotenv import load_dotenv

load_dotenv()

from database.db import init_db
from database.crud import get_db
# Import routers
from routers import patients, checkin, plans, progress, reports, chat, doctors

app = FastAPI(
    title="Move2Heal API",
    description="AI-Powered Personalized Rehabilitation Planner",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include all routers
app.include_router(doctors.router, prefix="/api/doctors", tags=["Doctors"])
app.include_router(patients.router, prefix="/api/patients", tags=["Patients"])
app.include_router(checkin.router, prefix="/api/checkin", tags=["Check-In"])
app.include_router(plans.router, prefix="/api/plans", tags=["Plans"])
app.include_router(progress.router, prefix="/api/progress", tags=["Progress"])
app.include_router(reports.router, prefix="/api/reports", tags=["Reports"])
app.include_router(chat.router, prefix="/api/chat", tags=["Chat"])

# Static file serving (frontend build)
frontend_path = os.path.join(os.path.dirname(__file__), "..", "frontend", "dist")

@app.get("/api/health")
def health_check():
    return {"status": "healthy", "service": "Move2Heal"}

@app.on_event("startup")
async def startup_event():
    print("\n" + "="*50)
    print("MOVE2HEAL BACKEND STARTING - CLINICAL PORTAL ACTIVE")
    print("="*50 + "\n")
    init_db()
    if not os.path.exists("models/recovery_model.pkl"):
        os.makedirs("models", exist_ok=True)

if os.path.exists(frontend_path):
    app.mount("/", StaticFiles(directory=frontend_path, html=True), name="static")

# Catch-all route for SPA support
@app.get("/{full_path:path}")
async def catch_all(full_path: str):
    if full_path.startswith("api/"):
        return {"error": "Endpoint not found"}
        
    index_file = os.path.join(frontend_path, "index.html")
    if os.path.exists(index_file):
        return FileResponse(index_file)
    return {"error": "Frontend build not found."}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
