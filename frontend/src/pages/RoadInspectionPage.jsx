import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { getCameraImage } from '../assets';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';

export function RoadInspectionPage() {
  const [inspections, setInspections] = useState([]);
  const [selectedId, setSelectedId] = useState('INSP-01');
  const [busy, setBusy] = useState(false);

  const loadInspections = async () => {
    const data = await api.getInspections();
    setInspections(data.inspections || []);
  };

  useEffect(() => {
    loadInspections();
  }, []);

  const active = inspections.find((i) => i.id === selectedId) || inspections[0];

  const handleStatusUpdate = async (status) => {
    if (!active || busy) return;
    setBusy(true);
    try {
      await api.updateInspection(active.id, status, active.notes);
      await loadInspections();
    } finally {
      setBusy(false);
    }
  };

  const handleDownloadJsonReport = () => {
    const blob = new Blob(
      [
        JSON.stringify(
          {
            report_title: 'VERAX – RoadGuard AI Surface & Safety Inspection Summary',
            provenance: 'DEMO DATA + VIDEO_MODEL_OUTPUT',
            generated_at: new Date().toISOString(),
            total_inspections: inspections.length,
            records: inspections,
          },
          null,
          2
        ),
      ],
      { type: 'application/json' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'verax_road_inspection_report.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AppShell
      title="Reports & Road Inspection"
      sidebarFooterTitle="8 INSPECTION SAMPLES"
      sidebarFooterSubtitle="Pavement & signage audit"
      headerActions={
        <button
          type="button"
          onClick={handleDownloadJsonReport}
          className="h-[36px] px-4 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-90"
        >
          Export Report (JSON)
        </button>
      }
    >
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-md">
        <section className="xl:col-span-7 bg-surface-container border border-outline rounded-md overflow-hidden shadow-sm">
          <div className="px-4 py-3 border-b border-outline flex items-center justify-between">
            <h2 className="font-title text-title-md text-on-surface">
              Road Surface &amp; Infrastructure Inspections ({inspections.length})
            </h2>
            <span className="font-mono text-mono-sm text-on-surface-variant">DEMO DATA</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-surface-container-high border-b border-outline">
                <tr>
                  <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">ID</th>
                  <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Issue</th>
                  <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Location</th>
                  <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Severity</th>
                  <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant font-body text-table-md">
                {inspections.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedId(item.id)}
                    className={`cursor-pointer ${
                      active?.id === item.id ? 'bg-primary-container/60' : 'hover:bg-surface-container-high'
                    }`}
                  >
                    <td className="px-4 py-3 font-mono text-on-primary-container">{item.id}</td>
                    <td className="px-4 py-3 font-medium">{item.issue_type}</td>
                    <td className="px-4 py-3 text-on-surface-variant">{item.location}</td>
                    <td className="px-4 py-3"><StatusBadge status={item.severity} /></td>
                    <td className="px-4 py-3"><StatusBadge status={item.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {active && (
          <aside className="xl:col-span-5 bg-surface-container border border-outline rounded-md p-gutter-md shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-outline-variant pb-2">
              <div>
                <span className="font-mono text-mono-sm text-on-primary-container">
                  {active.id} • {active.camera_id}
                </span>
                <h2 className="font-title text-title-md text-on-surface">{active.issue_type}</h2>
              </div>
              <StatusBadge status={active.status} />
            </div>

            <div className="rounded overflow-hidden border border-outline bg-surface-navy">
              <img
                src={getCameraImage(active.image_key)}
                alt={active.issue_type}
                className="w-full h-56 object-cover"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 font-mono text-mono-sm">
              <div className="bg-surface-container-low p-2.5 rounded border border-outline">
                <span className="text-on-surface-variant block">Segment</span>
                <span className="text-on-surface">{active.segment_id}</span>
              </div>
              <div className="bg-surface-container-low p-2.5 rounded border border-outline">
                <span className="text-on-surface-variant block">AI Confidence</span>
                <span className="text-secondary">{active.confidence}%</span>
              </div>
            </div>

            <p className="font-body text-body-md text-on-surface-variant">{active.notes}</p>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={busy}
                onClick={() => handleStatusUpdate('Scheduled')}
                className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-90"
              >
                Schedule Crew
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => handleStatusUpdate('Repaired')}
                className="px-4 py-2 rounded bg-success text-on-success font-label text-label-lg hover:opacity-90"
              >
                Mark Repaired
              </button>
            </div>
          </aside>
        )}
      </div>
    </AppShell>
  );
}
