from typing import List, Literal, Optional
from pydantic import BaseModel, Field


IncidentStatus = Literal["NEW", "INVESTIGATING", "VERIFIED", "RESOLVED", "REJECTED"]
SeverityLevel = Literal["low", "moderate", "high"]


class LoginRequest(BaseModel):
    email: str
    password: str
    remember_me: bool = True


class LoginResponse(BaseModel):
    token: str
    user: dict


class CameraRecord(BaseModel):
    id: str
    name: str
    corridor: str
    zone: str
    lat: float
    lng: float
    source_type: str
    status: str
    vehicles_tracked: int
    confidence: int
    image_key: str
    linked_incident: Optional[str] = None


class IncidentTimelineEntry(BaseModel):
    timestamp: str
    message: str


class IncidentRecord(BaseModel):
    id: str
    title: str
    category: str
    camera_id: str
    location: str
    severity: str
    status: IncidentStatus
    source: str = "DEMO DATA"
    reviewer: str = "Unassigned"
    timestamp: str
    image_key: str
    description: str
    timeline: List[IncidentTimelineEntry] = Field(default_factory=list)


class IncidentStatusUpdate(BaseModel):
    status: IncidentStatus
    reviewer: str = "Operator (DEMO)"


class IncidentNoteCreate(BaseModel):
    note: str


class VehicleRecord(BaseModel):
    id: str
    category: Literal["Car", "Motorcycle", "Truck", "Bus"]
    camera_id: str
    corridor: str
    estimated_speed_kmh: int
    confidence: int
    risk_flag: Literal["Normal", "Elevated", "Speed Risk"]
    timestamp: str


class RoadSegment(BaseModel):
    id: str
    name: str
    corridor: str
    score: int
    severity: SeverityLevel
    lat: float
    lng: float
    camera_id: str
    description: str
    recommendation: str


class RoadInspectionItem(BaseModel):
    id: str
    segment_id: str
    camera_id: str
    location: str
    issue_type: str
    severity: SeverityLevel
    status: Literal["Pending Review", "Scheduled", "Repaired"]
    confidence: int
    detected_at: str
    image_key: str
    notes: str


class InspectionUpdate(BaseModel):
    status: Literal["Pending Review", "Scheduled", "Repaired"]
    notes: Optional[str] = None


class DemoActionRequest(BaseModel):
    action: Literal["start", "stop", "reset", "generate_incident", "tick"]


class DataSourceRecord(BaseModel):
    id: str
    name: str
    provenance: str
    endpoint: str
    enabled: bool
    status: str
    last_sync: str
    description: str


class SettingsUpdate(BaseModel):
    speed_limit_kmh: Optional[int] = None
    retention_days: Optional[int] = None
    auto_triage_alerts: Optional[bool] = None
    weather_api_enabled: Optional[bool] = None
