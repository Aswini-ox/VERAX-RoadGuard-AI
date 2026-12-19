import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { ASSETS } from '../assets';
import { AppShell } from '../components/AppShell';
import { LeafletMap } from '../components/LeafletMap';
import { StatusBadge } from '../components/StatusBadge';

export function CommandCentrePage() {
  const [overview, setOverview] = useState(null);
  const [demoRunning, setDemoRunning] = useState(false);

  const loadOverview = async () => {
    try {
      const data = await api.getOverview();
      setOverview(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadOverview();
  }, []);

  useEffect(() => {
    if (!demoRunning) return;
    const interval = setInterval(async () => {
      try {
        await api.runDemoAction('tick');
        await loadOverview();
      } catch (err) {
        console.error(err);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [demoRunning]);

  const handleStart = async () => {
    await api.runDemoAction('start');
    setDemoRunning(true);
    loadOverview();
  };

  const handleStop = async () => {
    await api.runDemoAction('stop');
    setDemoRunning(false);
    loadOverview();
  };

  const kpis = overview?.kpis || {
    connected_cameras: 24,
    active_cameras: 20,
    vehicles_detected: 1248,
    high_risk_alerts: 18,
    active_incidents: 108,
    new_unverified: 32,
    traffic_density_pct: 64,
    system_health_pct: 99.4,
  };

  const mapMarkers = (overview?.map_nodes || []).map((n) => ({
    lat: n.lat,
    lng: n.lng,
    popup: `${n.id} — ${n.name} (DEMO DATA)`,
  }));

  return (
    <AppShell
      title="Command Centre"
      showSearch
      incidentCount={kpis.active_incidents}
      sidebarFooterSubtitle={`${kpis.connected_cameras} Cameras • ${kpis.vehicles_detected.toLocaleString()} Detections`}
    >
      {/* 6 METRIC CARDS */}
      <section className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-gutter-md">
        <article className="bg-surface-container border border-outline rounded-md p-[16px] shadow-sm flex flex-col gap-1">
          <span className="font-label text-label-sm text-on-surface-variant">Connected Cameras</span>
          <span className="font-kpi text-kpi-lg text-on-surface tabular-nums">{kpis.connected_cameras}</span>
          <span className="font-mono text-mono-sm text-secondary">{kpis.active_cameras} Active (DEMO DATA)</span>
        </article>
        <article className="bg-surface-container border border-outline rounded-md p-[16px] shadow-sm flex flex-col gap-1">
          <span className="font-label text-label-sm text-on-surface-variant">Vehicles Detected</span>
          <span className="font-kpi text-kpi-lg text-on-surface tabular-nums">{kpis.vehicles_detected.toLocaleString()}</span>
          <span className="font-mono text-mono-sm text-on-primary-container">+8.4% vs avg (DEMO)</span>
        </article>
        <article className="bg-surface-container border border-outline rounded-md p-[16px] shadow-sm flex flex-col gap-1">
          <span className="font-label text-label-sm text-on-surface-variant">High-Risk Alerts</span>
          <span className="font-kpi text-kpi-lg text-on-surface tabular-nums">{kpis.high_risk_alerts}</span>
          <span className="font-mono text-mono-sm text-on-surface-variant">Requires triage</span>
        </article>
        <article className="bg-surface-container border border-outline rounded-md p-[16px] shadow-sm flex flex-col gap-1">
          <span className="font-label text-label-sm text-on-surface-variant">Active Incidents</span>
          <span className="font-kpi text-kpi-lg text-on-surface tabular-nums">{kpis.active_incidents}</span>
          <span className="font-mono text-mono-sm text-on-surface-variant">{kpis.new_unverified} New / Unverified</span>
        </article>
        <article className="bg-surface-container border border-outline rounded-md p-[16px] shadow-sm flex flex-col gap-1">
          <span className="font-label text-label-sm text-on-surface-variant">Traffic Density</span>
          <span className="font-kpi text-kpi-lg text-on-surface tabular-nums">{kpis.traffic_density_pct}%</span>
          <span className="font-mono text-mono-sm text-secondary">Moderate corridor flow</span>
        </article>
        <article className="bg-surface-container border border-outline rounded-md p-[16px] shadow-sm flex flex-col gap-1">
          <span className="font-label text-label-sm text-on-surface-variant">System Health</span>
          <span className="font-kpi text-kpi-lg text-on-surface tabular-nums">{kpis.system_health_pct}%</span>
          <span className="font-mono text-mono-sm text-secondary">API &amp; UI Operational</span>
        </article>
      </section>

      {/* MAIN MONITORING & NETWORK ROW */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-md">
        <article className="xl:col-span-5 bg-surface-navy text-on-navy border border-outline rounded-md p-[20px] flex flex-col justify-between gap-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-mono-sm text-electric-blue">DEMO DATA • CAMERA PANEL</span>
              <h2 className="font-title text-title-md text-on-navy">CAM-001 — Coimbatore Highway</h2>
            </div>
            <Link to="/live-vision" className="px-3 py-1.5 rounded bg-primary text-on-primary font-label text-label-sm">
              Open AI Vision
            </Link>
          </div>
          <div className="rounded overflow-hidden border border-outline/30 relative">
            <img src={ASSETS.cam_001} alt="Coimbatore Highway camera preview" className="w-full h-56 object-cover" />
            <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-surface-navy/90 font-mono text-mono-sm text-electric-blue">
              {demoRunning ? 'Live Tick Active • 34 Vehicles Tracked' : 'Demo Feed • 34 Vehicles Tracked'}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleStart}
              className="h-[36px] rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-95"
            >
              Start Demo
            </button>
            <button
              type="button"
              onClick={handleStop}
              className="h-[36px] rounded bg-surface-container text-on-surface font-label text-label-lg hover:opacity-95"
            >
              Stop Demo
            </button>
          </div>
        </article>

        <article className="xl:col-span-7 bg-surface-container border border-outline rounded-md overflow-hidden shadow-sm flex flex-col">
          <div className="px-4 py-3 border-b border-outline flex items-center justify-between">
            <h2 className="font-title text-title-md text-on-surface">Road Network Overview ({kpis.connected_cameras} Demo Cameras)</h2>
            <Link to="/risk-intelligence-map" className="font-label text-label-lg text-on-primary-container hover:underline">
              Full Smart Map →
            </Link>
          </div>
          <div className="flex-1 min-h-[280px]">
            <LeafletMap center={[11.06, 77.04]} zoom={11} heightClass="h-full min-h-[280px]" markers={mapMarkers} />
          </div>
        </article>
      </section>

      {/* RECENT ALERTS TABLE */}
      <section className="bg-surface-container border border-outline rounded-md overflow-hidden shadow-sm">
        <div className="px-4 py-3 border-b border-outline flex items-center justify-between">
          <h2 className="font-title text-title-md text-on-surface">
            Recent Incident &amp; Alert Queue (Sample of {kpis.active_incidents} Demo Records)
          </h2>
          <Link to="/incident-centre" className="font-label text-label-lg text-on-primary-container hover:underline">
            Manage All Incidents →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-high border-b border-outline">
              <tr>
                <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Incident ID</th>
                <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Category</th>
                <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Camera</th>
                <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Status</th>
                <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-body text-table-md">
              {(overview?.recent_incidents || []).map((inc) => (
                <tr key={inc.id} className="hover:bg-surface-container-high">
                  <td className="px-4 py-3 font-mono text-on-primary-container">{inc.id}</td>
                  <td className="px-4 py-3">{inc.category}</td>
                  <td className="px-4 py-3 font-mono">{inc.camera_id}</td>
                  <td className="px-4 py-3"><StatusBadge status={inc.status} /></td>
                  <td className="px-4 py-3 font-mono text-on-surface-variant">{inc.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}
