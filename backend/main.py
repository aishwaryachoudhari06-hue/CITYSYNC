from typing import List

from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

import models
import schemas
import conflict_engine
from database import engine, get_db, Base
from seed_data import seed_if_empty
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins for development/testing
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="CitySync AI API",
    description="AI-powered urban infrastructure coordination platform for Nagpur.",
    version="1.0.0",
)

# Allow the React dev server to call this API.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # tighten this to your frontend origin before deploying
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup():
    db = next(get_db())
    seed_if_empty(db)


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "citysync-ai-backend"}


# ---------------------------------------------------------------- Projects --
@app.get("/api/projects", response_model=List[schemas.ProjectOut])
def list_projects(db: Session = Depends(get_db)):
    return db.query(models.Project).order_by(models.Project.start_date).all()


@app.get("/api/projects/{project_id}", response_model=schemas.ProjectOut)
def get_project(project_id: int, db: Session = Depends(get_db)):
    project = db.query(models.Project).filter(models.Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project


@app.post("/api/projects", response_model=schemas.ProjectOut, status_code=201)
def create_project(payload: schemas.ProjectCreate, db: Session = Depends(get_db)):
    project = models.Project(**payload.model_dump())
    db.add(project)
    db.commit()
    db.refresh(project)
    return project


@app.put("/api/projects/{project_id}", response_model=schemas.ProjectOut)
def update_project(project_id: int, payload: schemas.ProjectUpdate, db: Session = Depends(get_db)):
    project = db.query(models.Project).filter(models.Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(project, field, value)
    db.commit()
    db.refresh(project)
    return project


@app.delete("/api/projects/{project_id}", status_code=204)
def delete_project(project_id: int, db: Session = Depends(get_db)):
    project = db.query(models.Project).filter(models.Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    db.delete(project)
    db.commit()
    return None


# --------------------------------------------------------------- Conflicts --
@app.get("/api/conflicts", response_model=List[schemas.Conflict])
def get_conflicts(db: Session = Depends(get_db)):
    projects = db.query(models.Project).all()
    return conflict_engine.detect_conflicts(projects)


# --------------------------------------------------------------- Dashboard --
@app.get("/api/dashboard/stats", response_model=schemas.DashboardStats)
def dashboard_stats(db: Session = Depends(get_db)):
    projects = db.query(models.Project).all()
    conflicts = conflict_engine.detect_conflicts(projects)

    active = [p for p in projects if p.progress < 100]
    completed = [p for p in projects if p.progress >= 100]

    high_risk_ids = set()
    for c in conflicts:
        if c.severity == "High":
            high_risk_ids.add(c.project_a.id)
            high_risk_ids.add(c.project_b.id)

    by_department = {}
    for p in projects:
        by_department[p.department] = by_department.get(p.department, 0) + 1

    return schemas.DashboardStats(
        total_projects=len(projects),
        active_projects=len(active),
        completed_projects=len(completed),
        high_risk_projects=len(high_risk_ids),
        total_conflicts=len(conflicts),
        by_department=by_department,
    )


# --------------------------------------------------------------- What-If ----
@app.post("/api/whatif", response_model=schemas.WhatIfResult)
def whatif_simulator(payload: schemas.WhatIfRequest, db: Session = Depends(get_db)):
    target = db.query(models.Project).filter(models.Project.id == payload.project_id).first()
    if not target:
        raise HTTPException(status_code=404, detail="Project not found")
    all_projects = db.query(models.Project).all()
    return conflict_engine.simulate_delay(target, payload.delay_days, all_projects)
