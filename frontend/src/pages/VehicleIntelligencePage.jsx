import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';

export function VehicleIntelligencePage() {
  const [data, setData] = useState(null);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [speedLimit, setSpeedLimit] = useState(80);

  const loadVehicles = async (cat = category, q = search) => {
    const res = await api.getVehicles(cat, q);
    setData(res);
  };

  useEffect(() => {
    loadVehicles(category, search);
  }, [category, search]);

  const handleSpeedLimitChange = async (val) => {
    const num = Number(val) || 80;
    setSpeedLimit(num);
    await api.updateSettings({ speed_limit_kmh: num });
    loadVehicles(category, search);
  };

  const summary = data?.summary || {
    total_detections: 1248,
    cars: 612,
    motorcycles: 384,
    trucks_and_buses: 252,
  };

  return (
    <AppShell
      title="Vehicle & Speed Risk Intelligence"
      sidebarFooterTitle="DEMO DATA"
      sidebarFooterSubtitle={`${summary.total_detections.toLocaleString()} sample vehicle detections`}
      headerActions={
        <a
          href={api.getVehiclesCsvUrl()}
          className="h-[36px] px-4 rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-90 inline-flex items-center"
        >
          Export CSV
        </a>
      }
    >
      {/* SUMMARY CARDS */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <article className="bg-surface-container border border-outline rounded-md p-[16px] shadow-sm flex flex-col gap-1">
          <span className="font-label text-label-sm text-on-surface-variant">Total Detections (DEMO)</span>
          <span className="font-kpi text-kpi-lg text-on-surface tabular-nums">{summary.total_detections.toLocaleString()}</span>
          <span className="font-mono text-mono-sm text-secondary">Across 24 Demo Cameras</span>
        </article>
        <article className="bg-surface-container border border-outline rounded-md p-[16px] shadow-sm flex flex-col gap-1">
          <span className="font-label text-label-sm text-on-surface-variant">Cars &amp; SUVs</span>
          <span className="font-kpi text-kpi-lg text-on-surface tabular-nums">{summary.cars}</span>
          <span className="font-mono text-mono-sm text-on-primary-container">49% of corridor flow</span>
        </article>
        <article className="bg-surface-container border border-outline rounded-md p-[16px] shadow-sm flex flex-col gap-1">
          <span className="font-label text-label-sm text-on-surface-variant">Two-Wheelers</span>
          <span className="font-kpi text-kpi-lg text-on-surface tabular-nums">{summary.motorcycles}</span>
          <span className="font-mono text-mono-sm text-secondary">31% of corridor flow</span>
        </article>
        <article className="bg-surface-container border border-outline rounded-md p-[16px] shadow-sm flex flex-col gap-1">
          <span className="font-label text-label-sm text-on-surface-variant">Heavy Trucks &amp; Buses</span>
          <span className="font-kpi text-kpi-lg text-on-surface tabular-nums">{summary.trucks_and_buses}</span>
          <span className="font-mono text-mono-sm text-on-surface-variant">20% freight &amp; transit</span>
        </article>
      </section>

      {/* SPEED CALIBRATION NOTICE */}
      <div className="bg-surface-container border border-outline rounded-md p-4 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="material-symbols-outlined text-on-primary-container text-[20px]" aria-hidden="true">info</span>
          <span className="font-body text-body-md text-on-surface-variant">
            Reliable speed measurement requires calibrated cameras and known reference distances. Speed values below are{' '}
            <strong className="text-on-surface">Demonstration Estimates (DEMO DATA)</strong>.
          </span>
        </div>
        <label className="flex items-center gap-2 font-label text-label-lg text-on-surface">
          <span>Speed Limit (km/h):</span>
          <input
            type="number"
            value={speedLimit}
            min={20}
            max={120}
            onChange={(e) => handleSpeedLimitChange(e.target.value)}
            className="w-20 rounded bg-surface-container-high border border-outline px-2.5 py-1 text-body-md text-on-surface tabular-nums focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          />
        </label>
      </div>

      {/* FILTER TOOLBAR */}
      <div className="bg-surface-container border border-outline rounded-md p-4 shadow-sm flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search Vehicle ID (e.g. TRK-108) or Camera..."
          className="flex-1 min-w-[200px] rounded bg-surface-container-high border border-outline px-3 py-2 text-body-md text-on-surface placeholder-on-surface-variant focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        />
        <select
          aria-label="Filter by vehicle category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded bg-surface-container-high border border-outline px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <option value="all">All Categories</option>
          <option value="Car">Car</option>
          <option value="Motorcycle">Motorcycle</option>
          <option value="Truck">Truck</option>
          <option value="Bus">Bus</option>
        </select>
      </div>

      {/* VEHICLE TABLE */}
      <div className="bg-surface-container border border-outline rounded-md overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-low border-b border-outline">
              <tr>
                <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Vehicle ID</th>
                <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Category</th>
                <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Camera</th>
                <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Corridor</th>
                <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Est. Speed</th>
                <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Confidence</th>
                <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Risk Status</th>
                <th className="px-4 py-2.5 font-label text-label-sm text-on-surface-variant">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant font-body text-table-md">
              {(data?.vehicles || []).map((v) => {
                const overLimit = v.estimated_speed_kmh > speedLimit;
                return (
                  <tr key={v.id} className="hover:bg-surface-container-high">
                    <td className="px-4 py-3 font-mono text-on-primary-container">{v.id}</td>
                    <td className="px-4 py-3">{v.category}</td>
                    <td className="px-4 py-3 font-mono">{v.camera_id}</td>
                    <td className="px-4 py-3 text-on-surface-variant">{v.corridor}</td>
                    <td className={`px-4 py-3 font-mono tabular-nums ${overLimit ? 'text-error font-semibold' : ''}`}>
                      {v.estimated_speed_kmh} km/h
                    </td>
                    <td className="px-4 py-3 font-mono tabular-nums">{v.confidence}%</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={overLimit ? 'high' : v.risk_flag === 'Normal' ? 'low' : 'moderate'} />
                    </td>
                    <td className="px-4 py-3 font-mono text-on-surface-variant">{v.timestamp}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AppShell>
  );
}
