from datetime import date
from typing import List, Optional
from pydantic import BaseModel, Field


class ProjectBase(BaseModel):
    name: str
    department: str
    project_type: str
    address: str
    latitude: float
    longitude: float
    start_date: date
    end_date: date
    progress: int = Field(0, ge=0, le=100)
    priority: str = "Medium"
    dependencies: str = ""
    notes: str = ""


class ProjectCreate(ProjectBase):
    pass


class ProjectUpdate(BaseModel):
    name: Optional[str] = None
    department: Optional[str] = None
    project_type: Optional[str] = None
    address: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    start_date: Optional[date] = None
    end_date: Optional[date] = None
    progress: Optional[int] = None
    priority: Optional[str] = None
    dependencies: Optional[str] = None
    notes: Optional[str] = None


class ProjectOut(ProjectBase):
    id: int

    class Config:
        from_attributes = True


class Conflict(BaseModel):
    project_a: ProjectOut
    project_b: ProjectOut
    distance_meters: float
    overlap_days: int
    severity: str          # "High", "Medium", "Low"
    reason: str
    recommendation: str


class DashboardStats(BaseModel):
    total_projects: int
    active_projects: int
    completed_projects: int
    high_risk_projects: int
    total_conflicts: int
    by_department: dict


class WhatIfRequest(BaseModel):
    project_id: int
    delay_days: int = 0


class WhatIfResult(BaseModel):
    project: ProjectOut
    original_end_date: date
    new_start_date: date
    new_end_date: date
    affected_conflicts: List[Conflict]
    summary: str
