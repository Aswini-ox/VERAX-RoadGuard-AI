import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';

export function DemoControlCentrePage() {
  const [demo, setDemo] = useState(null);
  const [toast, setToast] = useState('');

  const loadDemo = async () => {
    const data = await api.getDemoStatus();
    setDemo(data);
  };

  useEffect(() => {
    loadDemo();
  }, []);

  const triggerAction = async (action) => {
    const res = await api.runDemoAction(action);
    setDemo(res);
    if (res.created_incident) {
      setToast(`Generated ${res.created_incident.id} on ${res.created_incident.camera_id}`);
      setTimeout(() => setToast(''), 4000);
    }
  };

  const m = demo?.metrics || {
    demo_cameras: 24,
    active_simulated: 20,
    vehicles_detected: 1248,
    risk_events: 18,
    sample_incidents: 108,
    road_inspections: 8,
    road_segments: 6,
  };

  const stateBadge =
    demo?.state === 'DEMO RUNNING'
      ? 'bg-success text-on-success'
      : demo?.state === 'STOPPED'
      ? 'bg-warning text-on-warning'
      : 'bg-primary-container text-on-primary-container';

  return (
    <AppShell
      title="Demo Control Centre"
      incidentCount={m.sample_incidents}
      sidebarFooterTitle="DEMO DATA"
      sidebarFooterSubtitle="7 Interactive Scenarios"
      topBanner={
        <div className="bg-surface-navy text-on-navy px-4 lg:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-mono-sm text-electric-blue font-semibold">
            DEMO ENVIRONMENT — SYNTHETIC SAMPLE DATA
          </span>
          <span className={`px-2.5 py-0.5 rounded-sm font-mono text-mono-sm ${stateBadge}`}>
            STATE: {demo?.state || 'STANDBY'}
          </span>
        </div>
      }
      headerActions={
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => triggerAction('start')}
            className="px-3.5 py-1.5 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-90"
          >
            Start Demo
          </button>
          <button
            type="button"
            onClick={() => triggerAction('stop')}
            className="px-3.5 py-1.5 rounded bg-surface-container-low border border-outline text-on-surface hover:border-error font-label text-label-lg"
          >
            Stop Demo
          </button>
          <button
            type="button"
            onClick={() => triggerAction('reset')}
            className="px-3.5 py-1.5 rounded bg-surface-container-low border border-outline text-on-surface font-label text-label-lg"
          >
            Reset Demo
          </button>
          <button
            type="button"
            onClick={() => triggerAction('generate_incident')}
            className="px-3.5 py-1.5 rounded bg-warning text-on-warning font-label text-label-lg hover:opacity-90"
          >
            Generate Test Incident
          </button>
        </div>
      }
    >
      {toast && (
        <div className="bg-primary-container border border-primary rounded-md px-4 py-2.5 flex items-center justify-between font-body text-body-md text-on-primary-container">
          <span>{toast}</span>
          <Link to="/incident-centre" className="font-label text-label-lg text-primary hover:underline">
            View in Incident Centre →
          </Link>
        </div>
      )}

      {/* INITIAL SYNTHETIC SAMPLE METRICS */}
      <section className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-7 gap-3">
        {[
          { label: 'Demo Cameras', value: m.demo_cameras, cls: 'text-on-surface' },
          { label: 'Active Simulated', value: m.active_simulated, cls: 'text-on-primary-container' },
          { label: 'Vehicles Detected', value: m.vehicles_detected.toLocaleString(), cls: 'text-on-surface' },
          { label: 'Risk Events', value: m.risk_events, cls: 'text-on-surface' },
          { label: 'Sample Incidents', value: m.sample_incidents, cls: 'text-on-surface' },
          { label: 'Road Inspections', value: m.road_inspections, cls: 'text-secondary' },
          { label: 'Road Segments', value: m.road_segments, cls: 'text-on-surface' },
        ].map((item) => (
          <div key={item.label} className="bg-surface-container border border-outline rounded p-3 shadow-sm">
            <span className="font-label text-label-sm text-on-surface-variant block">{item.label}</span>
            <span className={`font-headline text-headline-md tabular-nums ${item.cls}`}>{item.value}</span>
          </div>
        ))}
      </section>

      {/* 7 DEMO SCENARIOS TABLE */}
      <section className="bg-surface-container border border-outline rounded-md overflow-hidden shadow-sm">
        <div className="px-4 py-3 bg-surface-container-low border-b border-outline flex items-center justify-between">
          <h2 className="font-title text-title-md text-on-surface">
            Seven Demonstration Scenarios (DEMO DATA)
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-low border-b border-outline">
              <tr>
                <th className="px-4 py-2.5 font-label text-label-sm uppercase text-on-surface-variant">Scenario ID</th>
                <th className="px-4 py-2.5 font-label text-label-sm uppercase text-on-surface-variant">Scenario Name</th>
                <th className="px-4 py-2.5 font-label text-label-sm uppercase text-on-surface-variant">Camera</th>
                <th className="px-4 py-2.5 font-label text-label-sm uppercase text-on-surface-variant">Expected Event</th>
                <th className="px-4 py-2.5 font-label text-label-sm uppercase text-on-surface-variant">Status</th>
                <th className="px-4 py-2.5 font-label text-label-sm uppercase text-on-surface-variant">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant text-body-md">
              {(demo?.scenarios || []).map((scn) => (
                <tr key={scn.id}>
                  <td className="px-4 py-3 font-mono text-on-primary-container">{scn.id}</td>
                  <td className="px-4 py-3">{scn.name}</td>
                  <td className="px-4 py-3 font-mono">{scn.camera}</td>
                  <td className="px-4 py-3 text-on-surface-variant">{scn.event}</td>
                  <td className="px-4 py-3"><StatusBadge status={scn.status} /></td>
                  <td className="px-4 py-3">
                    <Link to={scn.target} className="text-on-primary-container hover:underline font-label text-label-lg">
                      Open →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* DATA PROVENANCE LEGEND */}
      <section className="bg-surface-container border border-outline rounded-md p-gutter-md shadow-sm flex flex-col gap-3">
        <h2 className="font-title text-title-md text-on-surface">Data Provenance &amp; Source Taxonomy</h2>
        <div className="flex flex-wrap gap-2 font-mono text-mono-sm">
          <span className="px-2.5 py-1 rounded-sm bg-primary-container text-on-primary-container">PUBLIC_OFFICIAL_DATA (MoRTH 2024)</span>
          <span className="px-2.5 py-1 rounded-sm bg-secondary text-on-secondary">LIVE_WEATHER_API (Open-Meteo)</span>
          <span className="px-2.5 py-1 rounded-sm bg-surface-navy text-electric-blue">VIDEO_MODEL_OUTPUT (YOLO/OpenCV)</span>
          <span className="px-2.5 py-1 rounded-sm bg-success text-on-success">HUMAN_VERIFIED</span>
          <span className="px-2.5 py-1 rounded-sm bg-warning text-on-warning">DEMO DATA</span>
        </div>
      </section>
    </AppShell>
  );
}
