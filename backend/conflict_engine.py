"""
CitySync AI - Conflict Intelligence Engine.

This module contains the core "innovation" logic described in the project brief:
  - Spatial + temporal conflict detection across projects from different departments
  - Severity scoring and human-readable recommendations
  - What-if delay simulation
"""
import math
from datetime import date, timedelta
from typing import List

import models
import schemas

# ---- Tunable parameters -----------------------------------------------
PROXIMITY_THRESHOLD_METERS = 400  # projects within this radius are considered "same area"

# Underground utility departments that dig up the road
UNDERGROUND_DEPTS = {"Water", "Gas", "Drainage", "Electricity", "Telecom"}
ROAD_DEPTS = {"Road"}


def haversine_distance_m(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """Great-circle distance between two points in meters."""
    R = 6371000  # Earth radius in meters
    phi1, phi2 = math.radians(lat1), math.radians(lat2)
    d_phi = math.radians(lat2 - lat1)
    d_lambda = math.radians(lon2 - lon1)
    a = (
        math.sin(d_phi / 2) ** 2
        + math.cos(phi1) * math.cos(phi2) * math.sin(d_lambda / 2) ** 2
    )
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return R * c


def date_overlap_days(a_start: date, a_end: date, b_start: date, b_end: date) -> int:
    """Number of overlapping days between two date ranges. 0 or negative = no overlap."""
    latest_start = max(a_start, b_start)
    earliest_end = min(a_end, b_end)
    delta = (earliest_end - latest_start).days + 1
    return max(delta, 0)


def _classify(a: models.Project, b: models.Project) -> tuple[str, str, str]:
    """Return (severity, reason, recommendation) for a conflicting pair."""
    a_dept, b_dept = a.department, b.department

    a_is_road = a_dept in ROAD_DEPTS
    b_is_road = b_dept in ROAD_DEPTS
    a_is_underground = a_dept in UNDERGROUND_DEPTS
    b_is_underground = b_dept in UNDERGROUND_DEPTS

    if (a_is_road and b_is_underground) or (b_is_road and a_is_underground):
        road_proj = a if a_is_road else b
        util_proj = b if a_is_road else a
        severity = "High"
        reason = (
            f"{util_proj.department} work ({util_proj.name}) overlaps in location and time "
            f"with {road_proj.department} work ({road_proj.name})."
        )
        recommendation = (
            f"Complete '{util_proj.name}' excavation before '{road_proj.name}' begins, "
            f"or postpone road resurfacing until underground work is finished, to avoid "
            f"re-digging a newly resurfaced road."
        )
        return severity, reason, recommendation

    if a_is_underground and b_is_underground:
        severity = "Medium"
        reason = (
            f"Two underground utility projects ('{a.name}' by {a_dept} and "
            f"'{b.name}' by {b_dept}) are planned in the same area during overlapping dates."
        )
        recommendation = (
            f"Coordinate a single joint excavation window between {a_dept} and {b_dept} "
            f"teams to avoid opening the same stretch of road twice."
        )
        return severity, reason, recommendation

    if a_is_road and b_is_road:
        severity = "Medium"
        reason = f"Two road projects ('{a.name}' and '{b.name}') overlap in the same area and time window."
        recommendation = "Merge or sequence the two road projects to avoid duplicated traffic diversions."
        return severity, reason, recommendation

    severity = "Low"
    reason = f"'{a.name}' ({a_dept}) and '{b.name}' ({b_dept}) are scheduled close together in location and time."
    recommendation = "Share schedules between departments to confirm there is no on-ground interference."
    return severity, reason, recommendation


def detect_conflicts(projects: List[models.Project]) -> List[schemas.Conflict]:
    """Pairwise conflict detection across all projects using location + timeline."""
    conflicts: List[schemas.Conflict] = []
    n = len(projects)
    for i in range(n):
        for j in range(i + 1, n):
            a, b = projects[i], projects[j]
            dist = haversine_distance_m(a.latitude, a.longitude, b.latitude, b.longitude)
            if dist > PROXIMITY_THRESHOLD_METERS:
                continue
            overlap = date_overlap_days(a.start_date, a.end_date, b.start_date, b.end_date)
            if overlap <= 0:
                continue
            severity, reason, recommendation = _classify(a, b)
            conflicts.append(
                schemas.Conflict(
                    project_a=schemas.ProjectOut.model_validate(a),
                    project_b=schemas.ProjectOut.model_validate(b),
                    distance_meters=round(dist, 1),
                    overlap_days=overlap,
                    severity=severity,
                    reason=reason,
                    recommendation=recommendation,
                )
            )
    # Highest severity first
    order = {"High": 0, "Medium": 1, "Low": 2}
    conflicts.sort(key=lambda c: order.get(c.severity, 3))
    return conflicts


def simulate_delay(
    target: models.Project, delay_days: int, all_projects: List[models.Project]
) -> schemas.WhatIfResult:
    """
    Shift the target project's schedule by delay_days (can be negative to pull it earlier)
    and recompute which other projects it would newly conflict with.
    """
    original_end = target.end_date
    new_start = target.start_date + timedelta(days=delay_days)
    new_end = target.end_date + timedelta(days=delay_days)

    # Build a shallow "shifted" copy so we don't mutate the DB row
    shifted = models.Project(
        id=target.id,
        name=target.name,
        department=target.department,
        project_type=target.project_type,
        address=target.address,
        latitude=target.latitude,
        longitude=target.longitude,
        start_date=new_start,
        end_date=new_end,
        progress=target.progress,
        priority=target.priority,
        dependencies=target.dependencies,
        notes=target.notes,
    )

    others = [p for p in all_projects if p.id != target.id]
    affected: List[schemas.Conflict] = []
    for other in others:
        dist = haversine_distance_m(shifted.latitude, shifted.longitude, other.latitude, other.longitude)
        if dist > PROXIMITY_THRESHOLD_METERS:
            continue
        overlap = date_overlap_days(shifted.start_date, shifted.end_date, other.start_date, other.end_date)
        if overlap <= 0:
            continue
        severity, reason, recommendation = _classify(shifted, other)
        affected.append(
            schemas.Conflict(
                project_a=schemas.ProjectOut.model_validate(target),
                project_b=schemas.ProjectOut.model_validate(other),
                distance_meters=round(dist, 1),
                overlap_days=overlap,
                severity=severity,
                reason=reason,
                recommendation=recommendation,
            )
        )

    order = {"High": 0, "Medium": 1, "Low": 2}
    affected.sort(key=lambda c: order.get(c.severity, 3))

    if delay_days == 0:
        summary = "No schedule change applied."
    elif not affected:
        direction = "delaying" if delay_days > 0 else "advancing"
        summary = (
            f"{direction.capitalize()} '{target.name}' by {abs(delay_days)} day(s) "
            f"creates no new conflicts with other planned projects."
        )
    else:
        high = sum(1 for c in affected if c.severity == "High")
        summary = (
            f"Shifting '{target.name}' by {delay_days:+d} day(s) affects {len(affected)} "
            f"other project(s), including {high} high-severity conflict(s). Coordination is recommended "
            f"before approving this schedule change."
        )

    return schemas.WhatIfResult(
        project=schemas.ProjectOut.model_validate(target),
        original_end_date=original_end,
        new_start_date=new_start,
        new_end_date=new_end,
        affected_conflicts=affected,
        summary=summary,
    )
