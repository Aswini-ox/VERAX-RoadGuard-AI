from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routes import router

app = FastAPI(
    title="VERAX – RoadGuard AI Backend",
    description="FastAPI service for VERAX RoadGuard AI demonstration telemetry, incident triage, GIS segments, and inspection workflows.",
    version="2.4.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)


@app.get("/")
def root() -> dict:
    return {
        "name": "VERAX – RoadGuard AI API",
        "version": "2.4.0",
        "docs": "/docs",
        "health": "/api/health",
    }
