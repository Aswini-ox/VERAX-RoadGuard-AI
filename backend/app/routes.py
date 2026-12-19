import csv
import io
from typing import Optional
from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from .models import (
    DemoActionRequest,
    IncidentNoteCreate,
    IncidentStatusUpdate,
    InspectionUpdate,
    LoginRequest,
    LoginResponse,
    SettingsUpdate,
)
from .store import store, utc_now_str

router = APIRouter(prefix="/api")


@router.get("/health")
def health_check() -> dict:
    return {
        "status": "healthy",
        "service": "VERAX – RoadGuard AI API",
        "mode": "DEMO DATA",
        "demo_state": store.demo_state,
    }


@router.post("/auth/login", response_model=LoginResponse)
def login(payload: LoginRequest) -> LoginResponse:
    if not payload.email.strip() or not payload.password.strip():
        raise HTTPException(status_code=400, detail="Email and password are required.")
    return LoginResponse(
        token="verax-demo-session-token-2026",
        user={
            "email": payload.email,
            "name": "Traffic Operations Lead",
            "initials": "OP",
            "role": "Regional Corridor Operator (DEMO)",
        },
    )


@router.get("/overview")
def get_overview() -> dict:
    status_counts = {"NEW": 0, "INVESTIGATING": 0, "VERIFIED": 0, "RESOLVED": 0, "REJECTED": 0}
    for inc in store.incidents:
        status_counts[inc.status] = status_counts.get(inc.status, 0) + 1
    active_cams = sum(1 for c in store.cameras if c.status == "DEMO ACTIVE")
    return {
        "demo_state": store.demo_state,
        "kpis": {
            "connected_cameras": len(store.cameras),
            "active_cameras": active_cams,
            "vehicles_detected": store.total_vehicles_detected,
            "high_risk_alerts": store.high_risk_alerts,
            "active_incidents": len(store.incidents),
            "new_unverified": status_counts["NEW"],
            "traffic_density_pct": store.traffic_density_pct,
            "system_health_pct": store.system_health_pct,
        },
        "incident_breakdown": status_counts,
        "morth_2024": {
            "road_accidents": "4,87,707",
            "fatalities": "1,77,175",
            "source_label": "PUBLIC_OFFICIAL_DATA (MoRTH 2024)",
            "report_url": "https://morth.gov.in/backend/documents/uploaded/Road%20Accidents%20in%20India%20-%202024.pdf",
        },
        "featured_camera": store.cameras[0].model_dump(),
        "recent_incidents": [i.model_dump() for i in store.incidents[:5]],
        "map_nodes": [
            {"id": c.id, "name": c.name, "lat": c.lat, "lng": c.lng, "status": c.status}
            for c in store.cameras[:8]
        ],
    }


@router.get("/cameras")
def list_cameras() -> dict:
    return {
        "total": len(store.cameras),
        "cameras": [c.model_dump() for c in store.cameras],
    }


@router.get("/cameras/{camera_id}")
def get_camera(camera_id: str) -> dict:
    for cam in store.cameras:
        if cam.id == camera_id:
            return cam.model_dump()
    raise HTTPException(status_code=404, detail="Camera not found")


@router.get("/incidents")
def list_incidents(status: Optional[str] = None) -> dict:
    counts = {"NEW": 0, "INVESTIGATING": 0, "VERIFIED": 0, "RESOLVED": 0, "REJECTED": 0}
    for inc in store.incidents:
        counts[inc.status] = counts.get(inc.status, 0) + 1
    items = store.incidents
    if status and status != "ALL":
        items = [i for i in items if i.status == status]
    return {
        "total": len(store.incidents),
        "counts": counts,
        "incidents": [i.model_dump() for i in items],
    }


@router.patch("/incidents/{incident_id}/status")
def update_incident_status(incident_id: str, payload: IncidentStatusUpdate) -> dict:
    for inc in store.incidents:
        if inc.id == incident_id:
            inc.status = payload.status
            inc.reviewer = payload.reviewer
            inc.timeline.append(
                type(inc.timeline[0])(
                    timestamp=utc_now_str(),
                    message=f"{incident_id} moved to {payload.status} by {payload.reviewer}.",
                )
            )
            return inc.model_dump()
    raise HTTPException(status_code=404, detail="Incident not found")


@router.post("/incidents/{incident_id}/notes")
def add_incident_note(incident_id: str, payload: IncidentNoteCreate) -> dict:
    note_text = payload.note.strip()
    if not note_text:
        raise HTTPException(status_code=400, detail="Note cannot be empty.")
    for inc in store.incidents:
        if inc.id == incident_id:
            inc.timeline.append(
                type(inc.timeline[0])(
                    timestamp=utc_now_str(),
                    message=f"Operator Note: {note_text}",
                )
            )
            return inc.model_dump()
    raise HTTPException(status_code=404, detail="Incident not found")


@router.get("/vehicles")
def list_vehicles(category: Optional[str] = None, search: Optional[str] = None) -> dict:
    limit = int(store.settings.get("speed_limit_kmh", 80))
    rows = store.vehicles
    if category and category != "all":
        rows = [v for v in rows if v.category == category]
    if search:
        q = search.strip().lower()
        rows = [
            v for v in rows
            if q in v.id.lower() or q in v.camera_id.lower() or q in v.corridor.lower()
        ]
    return {
        "speed_limit_kmh": limit,
        "summary": {
            "total_detections": store.total_vehicles_detected,
            "cars": 612,
            "motorcycles": 384,
            "trucks_and_buses": 252,
        },
        "vehicles": [
            {
                **v.model_dump(),
                "exceeds_limit": v.estimated_speed_kmh > limit,
            }
            for v in rows
        ],
    }


@router.get("/vehicles/export")
def export_vehicles_csv() -> StreamingResponse:
    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow(["Vehicle ID", "Category", "Camera", "Corridor", "Estimated Speed (km/h)", "Confidence (%)", "Risk Flag", "Timestamp", "Source"])
    for v in store.vehicles:
        writer.writerow([v.id, v.category, v.camera_id, v.corridor, v.estimated_speed_kmh, v.confidence, v.risk_flag, v.timestamp, "DEMO DATA"])
    output.seek(0)
    return StreamingResponse(
        iter([output.getvalue()]),
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=verax_vehicle_intelligence_demo.csv"},
    )


@router.get("/map/segments")
def list_map_segments(severity: Optional[str] = None) -> dict:
    segs = store.segments
    if severity and severity != "all":
        segs = [s for s in segs if s.severity == severity]
    return {
        "segments": [s.model_dump() for s in segs],
        "cameras": [c.model_dump() for c in store.cameras[:8]],
        "incidents": [
            {
                "id": i.id,
                "title": i.title,
                "status": i.status,
                "camera_id": i.camera_id,
                "severity": i.severity,
            }
            for i in store.incidents[:5]
        ],
    }


@router.get("/insights")
def get_insights() -> dict:
    return {
        "provenance": "VIDEO_MODEL_OUTPUT + DEMO DATA",
        "hourly_traffic": [
            {"hour": "06:00", "vehicles": 92, "risk_score": 28},
            {"hour": "08:00", "vehicles": 184, "risk_score": 56},
            {"hour": "10:00", "vehicles": 216, "risk_score": 68},
            {"hour": "12:00", "vehicles": 195, "risk_score": 61},
            {"hour": "14:00", "vehicles": 228, "risk_score": 74},
            {"hour": "16:00", "vehicles": 245, "risk_score": 78},
            {"hour": "18:00", "vehicles": 268, "risk_score": 82},
        ],
        "vehicle_distribution": [
            {"name": "Cars & SUVs", "value": 612},
            {"name": "Motorcycles", "value": 384},
            {"name": "Trucks", "value": 164},
            {"name": "Buses", "value": 88},
        ],
        "corridor_risk_scores": [
            {"corridor": s.name, "score": s.score, "severity": s.severity}
            for s in store.segments
        ],
        "recommendations": [
            {
                "id": "REC-01",
                "title": "Merge Ramp Signage & Signal Offset",
                "corridor": "SEG-03 • Highway Junction",
                "impact": "High Priority",
                "rationale": "Wrong-way demo event and peak freight volume (78/100 risk score) detected during 14:00–18:00 window.",
            },
            {
                "id": "REC-02",
                "title": "Pedestrian Refuge & Zebra Repaint",
                "corridor": "SEG-04 • Pedestrian Zone",
                "impact": "Moderate Priority",
                "rationale": "Crosswalk near-miss indicator INC-001 highlights turning conflict with two-wheelers.",
            },
            {
                "id": "REC-03",
                "title": "Outer Freight Lane Patching",
                "corridor": "SEG-05 • Road Inspection Corridor",
                "impact": "Maintenance",
                "rationale": "Clustered pothole detection (92% confidence) flagged at KM 14.",
            },
        ],
    }


@router.get("/inspections")
def list_inspections() -> dict:
    return {
        "total": len(store.inspections),
        "inspections": [item.model_dump() for item in store.inspections],
    }


@router.patch("/inspections/{inspection_id}")
def update_inspection(inspection_id: str, payload: InspectionUpdate) -> dict:
    for item in store.inspections:
        if item.id == inspection_id:
            item.status = payload.status
            if payload.notes is not None:
                item.notes = payload.notes
            return item.model_dump()
    raise HTTPException(status_code=404, detail="Inspection record not found")


@router.get("/demo")
def get_demo_status() -> dict:
    return {
        "state": store.demo_state,
        "metrics": {
            "demo_cameras": len(store.cameras),
            "active_simulated": sum(1 for c in store.cameras if c.status == "DEMO ACTIVE"),
            "vehicles_detected": store.total_vehicles_detected,
            "risk_events": store.high_risk_alerts,
            "sample_incidents": len(store.incidents),
            "road_inspections": len(store.inspections),
            "road_segments": len(store.segments),
        },
        "scenarios": [
            {"id": "SCN-01", "name": "Normal Highway Traffic", "camera": "CAM-001", "event": "Steady multi-lane vehicle flow", "status": "READY", "target": "/live-vision"},
            {"id": "SCN-02", "name": "Heavy Traffic", "camera": "CAM-003", "event": "High-density queue & slow-down", "status": "READY", "target": "/live-vision"},
            {"id": "SCN-03", "name": "Speed-Risk Demonstration", "camera": "CAM-001", "event": "Threshold exceedance estimate", "status": "SIMULATED", "target": "/vehicle-intelligence"},
            {"id": "SCN-04", "name": "Wrong-Way Movement", "camera": "CAM-003", "event": "INC-002 unverified alert", "status": "SIMULATED", "target": "/incident-centre"},
            {"id": "SCN-05", "name": "Pedestrian Interaction Risk", "camera": "CAM-004", "event": "INC-001 near-miss indicator", "status": "SIMULATED", "target": "/incident-centre"},
            {"id": "SCN-06", "name": "Poor Visibility", "camera": "CAM-002", "event": "Weather caution advisory", "status": "READY", "target": "/risk-intelligence-map"},
            {"id": "SCN-07", "name": "Road Damage Inspection", "camera": "CAM-005", "event": "INC-003 pothole sample", "status": "PENDING", "target": "/road-inspection"},
        ],
    }


@router.post("/demo/action")
def run_demo_action(payload: DemoActionRequest) -> dict:
    created_incident = None
    if payload.action == "start":
        store.demo_state = "DEMO RUNNING"
    elif payload.action == "stop":
        store.demo_state = "STOPPED"
    elif payload.action == "reset":
        store.reset()
        store.demo_state = "RESET TO INITIAL SAMPLE"
    elif payload.action == "generate_incident":
        created_incident = store.generate_test_incident().model_dump()
    elif payload.action == "tick":
        store.total_vehicles_detected += 2
    data = get_demo_status()
    if created_incident:
        data["created_incident"] = created_incident
    return data


@router.get("/data-sources")
def get_data_sources() -> dict:
    return {
        "sources": [s.model_dump() for s in store.data_sources],
        "settings": store.settings,
    }


@router.patch("/data-sources/{source_id}/toggle")
def toggle_data_source(source_id: str) -> dict:
    for src in store.data_sources:
        if src.id == source_id:
            src.enabled = not src.enabled
            src.status = "Active" if src.enabled else "Paused"
            return src.model_dump()
    raise HTTPException(status_code=404, detail="Data source not found")


@router.patch("/settings")
def update_settings(payload: SettingsUpdate) -> dict:
    for key, val in payload.model_dump(exclude_none=True).items():
        store.settings[key] = val
    return {"settings": store.settings}
