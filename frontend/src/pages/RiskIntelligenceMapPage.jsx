import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { AppShell } from '../components/AppShell';
import { LeafletMap } from '../components/LeafletMap';
import { StatusBadge } from '../components/StatusBadge';

export function RiskIntelligenceMapPage() {
  const [segments, setSegments] = useState([]);
  const [cameras, setCameras] = useState([]);
  const [severityFilter, setSeverityFilter] = useState('all');
  const [selectedSegId, setSelectedSegId] = useState('SEG-01');
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showCameras, setShowCameras] = useState(true);
  const [showIncidents, setShowIncidents] = useState(true);
  const [focusTarget, setFocusTarget] = useState(null);

  useEffect(() => {
    api.getMapSegments(severityFilter).then((data) => {
      setSegments(data.segments || []);
      setCameras(data.cameras || []);
    });
  }, [severityFilter]);

  const activeSegment = segments.find((s) => s.id === selectedSegId) || segments[0];

  const markers = [
    ...(showCameras
      ? cameras.map((c) => ({
          lat: c.lat,
          lng: c.lng,
          radius: 7,
          color: '#2878F0',
          fillColor: '#38BDF8',
          popup: `${c.id} — ${c.corridor} (DEMO)`,
        }))
      : []),
    ...(showIncidents
      ? [
          {
            lat: 11.032,
            lng: 76.982,
            radius: 9,
            color: '#D97706',
            fillColor: '#F59E0B',
            popup: 'INC-001 — Possible Near-Miss (NEW)',
          },
          {
            lat: 11.124,
            lng: 77.115,
            radius: 9,
            color: '#DC2626',
            fillColor: '#EF4444',
            popup: 'INC-002 — Wrong-Way Event (NEW)',
          },
          {
            lat: 11.158,
            lng: 77.185,
            radius: 9,
            color: '#D97706',
            fillColor: '#F59E0B',
            popup: 'INC-003 — Road Surface Damage (INVESTIGATING)',
          },
        ]
      : []),
  ];

  const circles = showHeatmap
    ? [
        { lat: 11.124, lng: 77.115, radius: 1400, color: '#DC2626', fillColor: '#EF4444' },
        { lat: 11.032, lng: 76.982, radius: 1100, color: '#D97706', fillColor: '#F59E0B' },
      ]
    : [];

  return (
    <AppShell
      title="Smart Road Map (GIS)"
      sidebarFooterTitle="OPENSTREETMAP + LEAFLET"
      sidebarFooterSubtitle="Demo corridor risk layers"
      headerActions={
        <select
          aria-label="Filter by severity"
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
          className="rounded bg-surface-container-high border border-outline px-3 py-1.5 text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <option value="all">All Severities</option>
          <option value="high">High Risk Segments</option>
          <option value="moderate">Moderate Risk</option>
          <option value="low">Low Risk</option>
        </select>
      }
    >
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-md">
        <aside className="xl:col-span-3 flex flex-col gap-gutter-md">
          <article className="bg-surface-container border border-outline rounded-md p-gutter-md shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between border-b border-outline-variant pb-2">
              <h2 className="font-title text-title-md text-on-surface">Road Segments ({segments.length})</h2>
              <span className="font-mono text-mono-sm text-on-primary-container">DEMO DATA</span>
            </div>
            <div className="flex flex-col gap-2">
              {segments.map((seg) => {
                const active = activeSegment?.id === seg.id;
                return (
                  <button
                    key={seg.id}
                    type="button"
                    onClick={() => {
                      setSelectedSegId(seg.id);
                      setFocusTarget({ lat: seg.lat, lng: seg.lng, zoom: 13 });
                    }}
                    className={`text-left p-2.5 rounded border flex justify-between items-center ${
                      active
                        ? 'bg-primary-container border-primary'
                        : 'bg-surface-container-high border-outline-variant hover:border-primary'
                    }`}
                  >
                    <div>
                      <span className="font-label text-label-lg text-on-surface block">
                        {seg.id} • {seg.name}
                      </span>
                      <span className="font-mono text-mono-sm text-on-surface-variant">
                        Score: {seg.score}/100
                      </span>
                    </div>
                    <StatusBadge status={seg.severity} />
                  </button>
                );
              })}
            </div>
          </article>

          <article className="bg-surface-container border border-outline rounded-md p-gutter-md shadow-sm flex flex-col gap-2">
            <h2 className="font-title text-title-md text-on-surface border-b border-outline-variant pb-2">
              Attribution &amp; Note
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Markers represent demonstration corridors, not official blackspot declarations. Map tiles © OpenStreetMap contributors.
            </p>
          </article>
        </aside>

        <section className="xl:col-span-6 bg-surface-container border border-outline rounded-md overflow-hidden shadow-sm flex flex-col">
          <div className="bg-surface-navy text-on-navy px-4 py-2.5 flex items-center justify-between">
            <span className="font-mono text-mono-sm text-electric-blue">COIMBATORE CORRIDOR DIGITAL TWIN</span>
            <span className="font-mono text-mono-sm text-on-navy-variant">24 Demo Nodes • OpenStreetMap</span>
          </div>
          <div className="flex-1 min-h-[520px]">
            <LeafletMap
              center={[11.07, 77.04]}
              zoom={11}
              heightClass="h-full min-h-[520px]"
              markers={markers}
              circles={circles}
              focusTarget={focusTarget}
            />
          </div>
        </section>

        <aside className="xl:col-span-3 flex flex-col gap-gutter-md">
          <article className="bg-surface-container border border-outline rounded-md p-gutter-md shadow-sm flex flex-col gap-3">
            <h2 className="font-title text-title-md text-on-surface border-b border-outline-variant pb-2">
              GIS Layer Controls
            </h2>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="font-body text-body-md text-on-surface">Risk Heatmap Overlay</span>
              <input
                type="checkbox"
                checked={showHeatmap}
                onChange={(e) => setShowHeatmap(e.target.checked)}
                className="rounded bg-surface-container-low border-outline text-on-primary-container focus:ring-primary"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="font-body text-body-md text-on-surface">Camera Markers ({cameras.length})</span>
              <input
                type="checkbox"
                checked={showCameras}
                onChange={(e) => setShowCameras(e.target.checked)}
                className="rounded bg-surface-container-low border-outline text-on-primary-container focus:ring-primary"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <span className="font-body text-body-md text-on-surface">Incident Clusters (3)</span>
              <input
                type="checkbox"
                checked={showIncidents}
                onChange={(e) => setShowIncidents(e.target.checked)}
                className="rounded bg-surface-container-low border-outline text-on-primary-container focus:ring-primary"
              />
            </label>
          </article>

          {activeSegment && (
            <article className="bg-surface-container border border-outline rounded-md p-gutter-md shadow-sm flex flex-col gap-3">
              <div className="flex items-center justify-between border-b border-outline-variant pb-2">
                <h2 className="font-title text-title-md text-on-surface">Selected Segment</h2>
                <span className="font-mono text-mono-sm text-on-primary-container">{activeSegment.id}</span>
              </div>
              <p className="font-title text-title-md text-on-surface">{activeSegment.corridor}</p>
              <p className="font-body text-body-md text-on-surface-variant">{activeSegment.description}</p>
              <div className="bg-surface-container-low border border-outline rounded p-3 flex flex-col gap-1 font-mono text-mono-sm">
                <span className="text-on-surface-variant">
                  Coordinates: <span className="text-on-surface">{activeSegment.lat}, {activeSegment.lng}</span>
                </span>
                <span className="text-on-surface-variant">
                  Recommendation: <span className="text-secondary">{activeSegment.recommendation}</span>
                </span>
              </div>
              <Link
                to="/live-vision"
                className="w-full py-2 rounded bg-primary text-on-primary text-center font-label text-label-lg hover:opacity-90"
              >
                Inspect Camera Feed
              </Link>
            </article>
          )}
        </aside>
      </div>
    </AppShell>
  );
}
