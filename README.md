# VERAX – RoadGuard AI

Intelligent Road Safety. Smarter Traffic. Safer Futures.

Full-stack road safety monitoring and geospatial traffic intelligence platform built with **React + Vite + Tailwind CSS + Leaflet + Recharts** on the frontend and **FastAPI** on the backend, using the VERAX design tokens and 7 raster assets.

## Project Structure

- `backend/` — FastAPI service (`app/main.py`, `app/routes.py`, `app/models.py`, `app/store.py`)
- `frontend/` — React + Vite + Tailwind CSS application with all 12 VERAX views:
  - `/` — Public Website (`LandingPage`)
  - `/sign-in` — Secure Sign In (`SignInPage`)
  - `/command-centre` — Overview & Live Telemetry (`CommandCentrePage`)
  - `/camera-management` — 24-Camera CCTV Wall (`CameraManagementPage`)
  - `/live-vision` — AI Detection Centre with Canvas Overlay & MP4 Upload (`LiveVisionPage`)
  - `/vehicle-intelligence` — Vehicle & Speed Risk Intelligence + CSV Export (`VehicleIntelligencePage`)
  - `/risk-intelligence-map` — Smart Road Map GIS with Leaflet + OpenStreetMap (`RiskIntelligenceMapPage`)
  - `/incident-centre` — Incident Triage & Verification Workflow (`IncidentCentrePage`)
  - `/ai-insights` — Analytics & Explainable AI Insights (`AIInsightsPage`)
  - `/road-inspection` — Reports & Road Inspection (`RoadInspectionPage`)
  - `/demo-control-centre` — Demo Control Centre (`DemoControlCentrePage`)
  - `/data-sources` — Settings & Data Provenance (`DataSourcesPage`)

## Quick Start

### 1. Run the FastAPI Backend (`http://127.0.0.1:8000`)

```powershell
cd backend
.\.venv\Scripts\python.exe -m uvicorn app.main:app --reload --port 8000
```

Interactive API docs are available at `http://127.0.0.1:8000/docs`.

### 2. Run the React + Vite Frontend (`http://127.0.0.1:5173`)

```powershell
cd frontend
npm run dev
```

The Vite dev server proxies `/api/*` requests directly to `http://127.0.0.1:8000`.

## Demo Credentials

- **Email:** `operator@verax-its.in`
- **Password:** `VeraxGuard2026!`
