import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';

const NAV_ITEMS = [
  { to: '/command-centre', icon: 'space_dashboard', label: 'Overview' },
  { to: '/camera-management', icon: 'videocam', label: 'Live Monitoring' },
  { to: '/live-vision', icon: 'visibility', label: 'AI Detection' },
  { to: '/vehicle-intelligence', icon: 'directions_car', label: 'Risk Intelligence' },
  { to: '/risk-intelligence-map', icon: 'map', label: 'Smart Map' },
  { to: '/incident-centre', icon: 'warning', label: 'Incidents', badgeKey: 'incidents' },
  { to: '/ai-insights', icon: 'analytics', label: 'Analytics' },
  { to: '/road-inspection', icon: 'summarize', label: 'Reports' },
  { to: '/demo-control-centre', icon: 'science', label: 'Camera Management' },
  { to: '/data-sources', icon: 'settings', label: 'Settings' },
];

export function AppShell({
  title,
  badgeText = 'DEMO DATA',
  badgeTone = 'primary',
  incidentCount = 108,
  sidebarFooterTitle = 'DEMO DATA',
  sidebarFooterSubtitle = '24 Cameras • 1,248 Detections',
  topBanner = null,
  headerActions = null,
  showSearch = false,
  onSearchChange = null,
  children,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [utcTime, setUtcTime] = useState('');
  const [searchValue, setSearchValue] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const dateStr = now.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
      });
      const timeStr = now.toISOString().slice(11, 16);
      setUtcTime(`${dateStr} • ${timeStr} UTC`);
    };
    updateClock();
    const t = setInterval(updateClock, 30000);
    return () => clearInterval(t);
  }, []);

  const badgeCls =
    badgeTone === 'warning'
      ? 'bg-warning text-on-warning'
      : 'bg-primary-container text-on-primary-container';

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearchValue(val);
    if (onSearchChange) {
      onSearchChange(val);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!onSearchChange && searchValue.trim()) {
      const q = searchValue.trim().toLowerCase();
      if (q.includes('inc')) navigate('/incident-centre');
      else if (q.includes('cam')) navigate('/camera-management');
      else if (q.includes('seg') || q.includes('map')) navigate('/risk-intelligence-map');
      else navigate('/vehicle-intelligence');
    }
  };

  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-screen flex">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-surface-navy/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`w-64 shrink-0 bg-surface-sidebar border-r border-outline min-h-screen flex-col justify-between ${
          sidebarOpen ? 'flex fixed inset-y-0 left-0 z-50' : 'hidden lg:flex'
        }`}
      >
        <div className="flex flex-col">
          <div className="h-16 px-4 border-b border-outline flex items-center justify-between">
            <Link to="/" onClick={() => setSidebarOpen(false)}>
              <BrandLogo />
            </Link>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden w-8 h-8 rounded border border-outline flex items-center justify-center text-on-surface"
              aria-label="Close sidebar"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
          </div>
          <nav className="p-3 flex flex-col gap-1" aria-label="Operations Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2.5 rounded font-label text-label-lg transition-colors duration-state-change ${
                    isActive
                      ? 'bg-surface-navy text-on-navy'
                      : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </span>
                {item.badgeKey === 'incidents' && (
                  <span className="px-2 py-0.5 rounded-full bg-error text-on-error font-label text-label-sm tabular-nums">
                    {incidentCount}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-outline">
          <div className="bg-surface-container-low rounded p-3 border border-outline">
            <span className="font-mono text-mono-sm text-secondary block">
              {sidebarFooterTitle}
            </span>
            <span className="font-body text-table-md text-on-surface-variant">
              {sidebarFooterSubtitle}
            </span>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        {topBanner}
        <header className="sticky top-0 z-30 min-h-16 py-2 bg-surface-container border-b border-outline px-4 lg:px-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Toggle sidebar"
              className="lg:hidden w-9 h-9 rounded bg-surface-container-low border border-outline flex items-center justify-center text-on-surface shrink-0"
            >
              <span className="material-symbols-outlined text-[20px]">menu</span>
            </button>
            <h1 className="font-headline text-title-md text-on-surface truncate">{title}</h1>
            <span className={`hidden sm:inline-flex px-2.5 py-0.5 rounded-sm font-mono text-mono-sm ${badgeCls}`}>
              {badgeText}
            </span>
          </div>

          {showSearch && (
            <form
              onSubmit={handleSearchSubmit}
              className="hidden md:flex items-center flex-1 max-w-md relative"
            >
              <span className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3 pointer-events-none">
                search
              </span>
              <input
                type="search"
                value={searchValue}
                onChange={handleSearch}
                placeholder="Search cameras, incidents, corridors..."
                className="w-full rounded bg-surface-container-high border border-outline pl-9 pr-3 py-1.5 text-body-md text-on-surface placeholder-on-surface-variant focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              />
            </form>
          )}

          <div className="flex items-center gap-3 shrink-0">
            {headerActions}
            <span className="hidden xl:inline font-mono text-mono-md text-on-surface-variant tabular-nums">
              {utcTime}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-surface-container-low border border-outline font-mono text-mono-sm text-secondary">
              <span className="w-2 h-2 rounded-full bg-success" />
              <span>System Healthy</span>
            </span>
            <Link
              to="/ai-insights"
              aria-label="Notifications"
              className="relative w-9 h-9 rounded bg-surface-container-low border border-outline flex items-center justify-center text-on-surface hover:border-primary"
            >
              <span className="material-symbols-outlined text-[20px]">notifications</span>
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-error text-on-error font-label text-label-sm flex items-center justify-center tabular-nums">
                3
              </span>
            </Link>
            <Link
              to="/sign-in"
              className="w-9 h-9 rounded-full bg-surface-navy flex items-center justify-center text-on-navy font-label text-label-lg"
              title="Operator Profile"
            >
              OP
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6 flex flex-col gap-gutter-md">{children}</main>
      </div>
    </div>
  );
}
