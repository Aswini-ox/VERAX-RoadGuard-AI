import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { getCameraImage } from '../assets';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';

export function IncidentCentrePage() {
  const [incidents, setIncidents] = useState([]);
  const [counts, setCounts] = useState({ NEW: 32, INVESTIGATING: 24, VERIFIED: 28, RESOLVED: 24 });
  const [total, setTotal] = useState(108);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedId, setSelectedId] = useState('INC-001');
  const [noteInput, setNoteInput] = useState('');
  const [busy, setBusy] = useState(false);

  const loadIncidents = async (filter = statusFilter) => {
    try {
      const data = await api.getIncidents(filter);
      setIncidents(data.incidents || []);
      setCounts(data.counts || counts);
      setTotal(data.total ?? 108);
      if (data.incidents?.length && !data.incidents.some((i) => i.id === selectedId)) {
        setSelectedId(data.incidents[0].id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadIncidents(statusFilter);
  }, [statusFilter]);

  const activeIncident = incidents.find((i) => i.id === selectedId) || incidents[0];

  const handleStatusChange = async (nextStatus) => {
    if (!activeIncident || busy) return;
    setBusy(true);
    try {
      await api.updateIncidentStatus(activeIncident.id, nextStatus);
      await loadIncidents(statusFilter);
    } finally {
      setBusy(false);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!activeIncident || !noteInput.trim() || busy) return;
    setBusy(true);
    try {
      await api.addIncidentNote(activeIncident.id, noteInput.trim());
      setNoteInput('');
      await loadIncidents(statusFilter);
    } finally {
      setBusy(false);
    }
  };

  return (
    <AppShell
      title="Incident Management"
      incidentCount={total}
      sidebarFooterTitle="HUMAN VERIFICATION"
      sidebarFooterSubtitle={`${total} Sample Incidents (DEMO DATA)`}
      headerActions={
        <span className="hidden md:inline font-mono text-mono-sm text-on-surface-variant">
          Workflow: NEW → INVESTIGATING → VERIFIED → RESOLVED
        </span>
      }
    >
      {/* SUMMARY BAR */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        {[
          { label: 'NEW (Unverified)', key: 'NEW', badge: 'NEW', filterVal: 'NEW' },
          { label: 'INVESTIGATING', key: 'INVESTIGATING', badge: 'ACTIVE', filterVal: 'INVESTIGATING' },
          { label: 'VERIFIED', key: 'VERIFIED', badge: 'CONFIRMED', filterVal: 'VERIFIED' },
          { label: 'RESOLVED', key: 'RESOLVED', badge: 'CLOSED', filterVal: 'RESOLVED' },
        ].map((card) => (
          <button
            key={card.key}
            type="button"
            onClick={() => setStatusFilter((prev) => (prev === card.filterVal ? 'ALL' : card.filterVal))}
            className={`text-left bg-surface-container border rounded-md p-[16px] shadow-sm flex items-center justify-between transition-colors ${
              statusFilter === card.filterVal ? 'border-primary ring-1 ring-primary' : 'border-outline hover:border-primary'
            }`}
          >
            <div>
              <span className="font-label text-label-sm text-on-surface-variant block">{card.label}</span>
              <span className="font-kpi text-kpi-lg text-on-surface tabular-nums">{counts[card.key] || 0}</span>
            </div>
            <StatusBadge status={card.key} />
          </button>
        ))}
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-md">
        {/* INCIDENT QUEUE LIST */}
        <section className="xl:col-span-5 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-title text-title-md text-on-surface">
              Priority Triage Queue ({incidents.length} Shown / {total} Total • DEMO DATA)
            </h2>
            {statusFilter !== 'ALL' && (
              <button
                type="button"
                onClick={() => setStatusFilter('ALL')}
                className="font-label text-label-sm text-primary hover:underline"
              >
                Show All
              </button>
            )}
          </div>

          <div className="flex flex-col gap-3 max-h-[680px] overflow-y-auto pr-1">
            {incidents.slice(0, 25).map((inc) => {
              const active = activeIncident?.id === inc.id;
              return (
                <button
                  key={inc.id}
                  type="button"
                  onClick={() => setSelectedId(inc.id)}
                  className={`text-left bg-surface-container rounded-md p-gutter-md shadow-sm flex flex-col gap-2 ${
                    active ? 'border-2 border-primary' : 'border border-outline hover:border-primary'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-mono-md text-on-primary-container">{inc.id}</span>
                    <StatusBadge status={inc.status} />
                  </div>
                  <span className="font-title text-title-md text-on-surface">{inc.title}</span>
                  <span className="font-mono text-mono-sm text-on-surface-variant">
                    {inc.camera_id} • {inc.location} • {inc.timestamp}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* EVIDENCE & INVESTIGATION WORKSPACE */}
        {activeIncident && (
          <section className="xl:col-span-7 bg-surface-container border border-outline rounded-md p-gutter-lg shadow-sm flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant pb-3">
              <div>
                <span className="font-mono text-mono-sm text-on-primary-container">
                  {activeIncident.id} • {activeIncident.source}
                </span>
                <h2 className="font-headline text-headline-md text-on-surface">{activeIncident.title}</h2>
              </div>
              <StatusBadge status={activeIncident.status} />
            </div>

            <div className="rounded overflow-hidden border border-outline bg-surface-navy">
              <img
                src={getCameraImage(activeIncident.image_key)}
                alt={`${activeIncident.id} evidence frame`}
                className="w-full h-64 object-cover"
              />
            </div>

            <p className="font-body text-body-md text-on-surface-variant">{activeIncident.description}</p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-mono-sm">
              <div className="bg-surface-container-low p-2.5 rounded border border-outline">
                <span className="text-on-surface-variant block">Camera</span>
                <span className="text-on-surface">{activeIncident.camera_id}</span>
              </div>
              <div className="bg-surface-container-low p-2.5 rounded border border-outline">
                <span className="text-on-surface-variant block">Severity</span>
                <span className="text-on-surface">{activeIncident.severity}</span>
              </div>
              <div className="bg-surface-container-low p-2.5 rounded border border-outline">
                <span className="text-on-surface-variant block">Source</span>
                <span className="text-secondary">{activeIncident.source}</span>
              </div>
              <div className="bg-surface-container-low p-2.5 rounded border border-outline">
                <span className="text-on-surface-variant block">Reviewer</span>
                <span className="text-on-surface">{activeIncident.reviewer}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                type="button"
                disabled={busy}
                onClick={() => handleStatusChange('INVESTIGATING')}
                className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-90 disabled:opacity-60"
              >
                Start Investigation
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => handleStatusChange('VERIFIED')}
                className="px-4 py-2 rounded bg-surface-navy text-on-navy font-label text-label-lg hover:opacity-90 disabled:opacity-60"
              >
                Verify Incident
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => handleStatusChange('RESOLVED')}
                className="px-4 py-2 rounded bg-success text-on-success font-label text-label-lg hover:opacity-90 disabled:opacity-60"
              >
                Mark Resolved
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => handleStatusChange('REJECTED')}
                className="px-4 py-2 rounded bg-error text-on-error font-label text-label-lg hover:opacity-90 disabled:opacity-60"
              >
                Reject
              </button>
            </div>

            <div className="border-t border-outline-variant pt-4 flex flex-col gap-2">
              <h3 className="font-title text-title-md text-on-surface">Investigation Timeline</h3>
              <ul className="flex flex-col gap-2 font-body text-body-md text-on-surface-variant">
                {(activeIncident.timeline || []).map((entry, idx) => (
                  <li key={idx}>• {entry.timestamp} — {entry.message}</li>
                ))}
              </ul>
              <form onSubmit={handleAddNote} className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder="Add operator investigation note..."
                  className="flex-1 rounded bg-surface-container-high border border-outline px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="px-4 py-2 rounded bg-surface-container-low border border-outline text-on-primary-container font-label text-label-lg hover:border-primary"
                >
                  Add Note
                </button>
              </form>
            </div>
          </section>
        )}
      </div>
    </AppShell>
  );
}
