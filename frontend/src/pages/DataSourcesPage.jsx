import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { AppShell } from '../components/AppShell';

export function DataSourcesPage() {
  const [sources, setSources] = useState([]);
  const [settings, setSettings] = useState({
    speed_limit_kmh: 80,
    retention_days: 30,
    auto_triage_alerts: true,
    weather_api_enabled: true,
  });
  const [savedNotice, setSavedNotice] = useState('');

  const loadData = async () => {
    const res = await api.getDataSources();
    setSources(res.sources || []);
    if (res.settings) setSettings(res.settings);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleToggleSource = async (id) => {
    await api.toggleDataSource(id);
    loadData();
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    await api.updateSettings(settings);
    setSavedNotice('Operational settings updated.');
    setTimeout(() => setSavedNotice(''), 3000);
  };

  return (
    <AppShell
      title="Settings & Data Sources"
      badgeText="PROVENANCE & CONFIG"
      sidebarFooterTitle="DATA GOVERNANCE"
      sidebarFooterSubtitle="Official, API & Demo feeds"
    >
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-md">
        <section className="xl:col-span-8 flex flex-col gap-3">
          <h2 className="font-title text-title-md text-on-surface">Connected Telemetry &amp; Provenance Sources</h2>
          <div className="flex flex-col gap-3">
            {sources.map((src) => (
              <article
                key={src.id}
                className="bg-surface-container border border-outline rounded-md p-[20px] shadow-sm flex flex-wrap items-start justify-between gap-4"
              >
                <div className="flex flex-col gap-1 max-w-xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-title text-title-md text-on-surface">{src.name}</span>
                    <span className="px-2 py-0.5 rounded-sm bg-primary-container text-on-primary-container font-mono text-mono-sm">
                      {src.provenance}
                    </span>
                  </div>
                  <p className="font-body text-table-md text-on-surface-variant">{src.description}</p>
                  <span className="font-mono text-mono-sm text-on-surface-variant truncate">
                    Endpoint: {src.endpoint} • Sync: {src.last_sync}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`px-2.5 py-1 rounded-sm font-mono text-mono-sm ${
                      src.enabled ? 'bg-success text-on-success' : 'bg-surface-container-low text-on-surface-variant border border-outline'
                    }`}
                  >
                    {src.enabled ? src.status : 'Paused'}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleToggleSource(src.id)}
                    className="px-3 py-1.5 rounded border border-outline bg-surface-container-high font-label text-label-sm hover:border-primary"
                  >
                    {src.enabled ? 'Disable' : 'Enable'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="xl:col-span-4">
          <form
            onSubmit={handleSaveSettings}
            className="bg-surface-container border border-outline rounded-md p-[20px] shadow-sm flex flex-col gap-4"
          >
            <h2 className="font-title text-title-md text-on-surface border-b border-outline-variant pb-2">
              Corridor Threshold Settings
            </h2>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-lg text-on-surface">Default Speed Limit (km/h)</span>
              <input
                type="number"
                min={20}
                max={120}
                value={settings.speed_limit_kmh}
                onChange={(e) => setSettings({ ...settings, speed_limit_kmh: Number(e.target.value) })}
                className="rounded bg-surface-container-high border border-outline px-3 py-2 text-body-md text-on-surface"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-lg text-on-surface">Clip Retention Window (Days)</span>
              <input
                type="number"
                min={7}
                max={365}
                value={settings.retention_days}
                onChange={(e) => setSettings({ ...settings, retention_days: Number(e.target.value) })}
                className="rounded bg-surface-container-high border border-outline px-3 py-2 text-body-md text-on-surface"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer pt-1">
              <span className="font-body text-body-md text-on-surface">Auto-Queue High-Risk Alerts</span>
              <input
                type="checkbox"
                checked={settings.auto_triage_alerts}
                onChange={(e) => setSettings({ ...settings, auto_triage_alerts: e.target.checked })}
                className="rounded bg-surface-container-low border-outline text-primary"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="font-body text-body-md text-on-surface">Open-Meteo Weather Polling</span>
              <input
                type="checkbox"
                checked={settings.weather_api_enabled}
                onChange={(e) => setSettings({ ...settings, weather_api_enabled: e.target.checked })}
                className="rounded bg-surface-container-low border-outline text-primary"
              />
            </label>

            <button
              type="submit"
              className="w-full h-[40px] rounded bg-primary text-on-primary font-label text-label-lg hover:opacity-90"
            >
              Save Settings
            </button>

            {savedNotice && (
              <div className="p-2.5 rounded bg-success/15 border border-success text-on-surface font-body text-table-md">
                {savedNotice}
              </div>
            )}
          </form>
        </aside>
      </div>
    </AppShell>
  );
}
