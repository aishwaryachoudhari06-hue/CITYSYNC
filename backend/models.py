from sqlalchemy import Column, Integer, String, Float, Date, Text
from database import Base


class Project(Base):
    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    department = Column(String, nullable=False)       # Water, Gas, Road, Electricity, Drainage, Telecom
    project_type = Column(String, nullable=False)      # e.g. "Pipeline Laying", "Resurfacing"
    address = Column(String, nullable=False)
    latitude = Column(Float, nullable=False)
    longitude = Column(Float, nullable=False)
    start_date = Column(Date, nullable=False)
    end_date = Column(Date, nullable=False)
    progress = Column(Integer, default=0)               # 0-100
    priority = Column(String, default="Medium")          # Low, Medium, High, Critical
    # Comma-separated list of project IDs this project depends on (simple prototype approach)
    dependencies = Column(Text, default="")
    notes = Column(Text, default="")
