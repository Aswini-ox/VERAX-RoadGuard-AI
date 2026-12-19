import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import { getCameraImage } from '../assets';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';

export function CameraManagementPage() {
  const [cameras, setCameras] = useState([]);
  const [gridCols, setGridCols] = useState(3);
  const [expandedCam, setExpandedCam] = useState(null);

  useEffect(() => {
    api.getCameras().then((data) => setCameras(data.cameras || []));
  }, []);

  const featured = cameras.slice(0, 5);
  const gridCls =
    gridCols === 1
      ? 'grid grid-cols-1 gap-gutter-md'
      : gridCols === 2
      ? 'grid grid-cols-1 md:grid-cols-2 gap-gutter-md'
      : 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter-md';

  return (
    <AppShell
      title="Multi-Camera CCTV Wall (24 Demo Records)"
      badgeText="DEMO DATA"
      badgeTone="warning"
      sidebarFooterTitle="24 DEMO CAMERAS"
      sidebarFooterSubtitle="Simulated & prerecorded"
      headerActions={
        <div className="flex items-center gap-2">
          {[
            { cols: 1, label: '1-Cam' },
            { cols: 2, label: '4-Cam' },
            { cols: 3, label: 'Wall' },
          ].map((mode) => (
            <button
              key={mode.cols}
              type="button"
              onClick={() => setGridCols(mode.cols)}
              className={`px-2.5 py-1 rounded font-label text-label-sm ${
                gridCols === mode.cols
                  ? 'bg-surface-navy text-on-navy'
                  : 'border border-outline text-on-surface hover:border-primary'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      }
    >
      {/* FEATURED CAMERA TILES */}
      <div className={gridCls}>
        {featured.map((cam) => (
          <article
            key={cam.id}
            className="bg-surface-navy text-on-navy border border-outline rounded-md overflow-hidden shadow-sm"
          >
            <img
              src={getCameraImage(cam.image_key)}
              alt={cam.id}
              className="w-full h-44 object-cover"
            />
            <div className="p-4 flex flex-col gap-2">
              <h2 className="font-title text-title-md">
                {cam.id} — {cam.name}
              </h2>
              <span className="font-mono text-mono-sm text-electric-blue">
                {cam.source_type.toUpperCase()} • {cam.vehicles_tracked} Vehicles • {cam.confidence}% Conf
                {cam.linked_incident ? ` • ${cam.linked_incident}` : ''}
              </span>
              <div className="flex gap-2 pt-2">
                <Link
                  to="/live-vision"
                  className="px-3 py-1.5 rounded bg-primary text-on-primary font-label text-label-sm"
                >
                  AI Vision
                </Link>
                <button
                  type="button"
                  onClick={() => setExpandedCam(cam)}
                  className="px-3 py-1.5 rounded bg-surface-container text-on-surface font-label text-label-sm"
                >
                  Expand
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* FULL 24-CAMERA REGISTRY TABLE */}
      <section className="bg-surface-container border border-outline rounded-md overflow-hidden shadow-sm">
        <div className="px-4 py-3 border-b border-outline flex items-center justify-between">
          <h2 className="font-title text-title-md text-on-surface">
            All {cameras.length} Demonstration Camera Records (CAM-001 to CAM-024)
          </h2>
          <span className="font-mono text-mono-sm text-on-surface-variant">DEMO DATA</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-high border-b border-outline">
              <tr>
                <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Camera ID</th>
                <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Corridor Location</th>
                <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Source Type</th>
                <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Tracked</th>
                <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-body text-table-md">
              {cameras.map((cam) => (
                <tr key={cam.id} className="hover:bg-surface-container-high">
                  <td className="px-4 py-2.5 font-mono text-on-primary-container">{cam.id}</td>
                  <td className="px-4 py-2.5">{cam.name}</td>
                  <td className="px-4 py-2.5 text-on-surface-variant">{cam.source_type}</td>
                  <td className="px-4 py-2.5 font-mono tabular-nums">{cam.vehicles_tracked}</td>
                  <td className="px-4 py-2.5">
                    <StatusBadge status={cam.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {expandedCam && (
        <div className="fixed inset-0 z-50 bg-surface-navy/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-3xl bg-surface-container border border-outline rounded-lg overflow-hidden">
            <div className="px-4 py-3 border-b border-outline flex items-center justify-between">
              <h3 className="font-title text-title-md text-on-surface">
                {expandedCam.id} — {expandedCam.name}
              </h3>
              <button
                type="button"
                onClick={() => setExpandedCam(null)}
                className="w-8 h-8 rounded bg-surface-container-low border border-outline text-on-surface flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            </div>
            <img
              src={getCameraImage(expandedCam.image_key)}
              alt={expandedCam.name}
              className="w-full h-[420px] object-cover"
            />
          </div>
        </div>
      )}
    </AppShell>
  );
}
