"""
Seeds the database with sample infrastructure projects located on real Nagpur
roads, chosen so the conflict engine has something meaningful to detect out
of the box. Safe to re-run: it only seeds when the table is empty.
"""
from datetime import date
from sqlalchemy.orm import Session
import models

SAMPLE_PROJECTS = [
    # --- Wardha Road cluster: deliberately overlapping -> should trigger conflicts ---
    dict(
        name="Wardha Road Water Pipeline Renewal",
        department="Water",
        project_type="Pipeline Laying",
        address="Wardha Road, near Dharampeth, Nagpur",
        latitude=21.1300, longitude=79.0550,
        start_date=date(2026, 8, 20), end_date=date(2026, 8, 30),
        progress=35, priority="High",
        notes="Replacing 40-year-old cast iron water mains.",
    ),
    dict(
        name="Wardha Road Resurfacing",
        department="Road",
        project_type="Resurfacing",
        address="Wardha Road, near Dharampeth, Nagpur",
        latitude=21.1303, longitude=79.0553,
        start_date=date(2026, 8, 25), end_date=date(2026, 9, 5),
        progress=0, priority="Medium",
        notes="Full-width asphalt resurfacing after monsoon damage.",
    ),
    dict(
        name="Wardha Road Gas Pipeline Extension",
        department="Gas",
        project_type="Pipeline Laying",
        address="Wardha Road, near Dharampeth, Nagpur",
        latitude=21.1298, longitude=79.0547,
        start_date=date(2026, 8, 22), end_date=date(2026, 8, 29),
        progress=10, priority="Medium",
        notes="New PNG connection line for residential sector.",
    ),
    # --- Amravati Road cluster: overlapping road widening + telecom ---
    dict(
        name="Amravati Road Fiber Installation",
        department="Telecom",
        project_type="Fiber Laying",
        address="Amravati Road, near Wadi, Nagpur",
        latitude=21.1650, longitude=79.0250,
        start_date=date(2026, 8, 18), end_date=date(2026, 8, 24),
        progress=60, priority="Low",
        notes="Underground fiber duct for broadband expansion.",
    ),
    dict(
        name="Amravati Road Widening Project",
        department="Road",
        project_type="Road Widening",
        address="Amravati Road, near Wadi, Nagpur",
        latitude=21.1653, longitude=79.0253,
        start_date=date(2026, 8, 20), end_date=date(2026, 9, 1),
        progress=5, priority="Critical",
        notes="Widening from 2 lanes to 4 lanes.",
    ),
    # --- Kamptee Road cluster: same spot, but scheduled apart -> no conflict (control case) ---
    dict(
        name="Kamptee Road Electricity Cable Undergrounding",
        department="Electricity",
        project_type="Cable Laying",
        address="Kamptee Road, near Indora Square, Nagpur",
        latitude=21.1720, longitude=79.1080,
        start_date=date(2026, 9, 1), end_date=date(2026, 9, 10),
        progress=0, priority="Medium",
        notes="Moving overhead lines underground for safety.",
    ),
    dict(
        name="Kamptee Road Drainage Upgrade",
        department="Drainage",
        project_type="Storm Drain Construction",
        address="Kamptee Road, near Indora Square, Nagpur",
        latitude=21.1723, longitude=79.1083,
        start_date=date(2026, 9, 15), end_date=date(2026, 9, 25),
        progress=0, priority="High",
        notes="New storm-water drain to reduce monsoon waterlogging.",
    ),
    # --- Standalone project, far from other clusters ---
    dict(
        name="Central Avenue Streetlight Upgrade",
        department="Electricity",
        project_type="Streetlight Installation",
        address="Central Avenue, Itwari, Nagpur",
        latitude=21.1600, longitude=79.1000,
        start_date=date(2026, 9, 5), end_date=date(2026, 9, 12),
        progress=0, priority="Low",
        notes="LED streetlight replacement drive.",
    ),
]


def seed_if_empty(db: Session):
    if db.query(models.Project).count() > 0:
        return
    for data in SAMPLE_PROJECTS:
        db.add(models.Project(**data))
    db.commit()
