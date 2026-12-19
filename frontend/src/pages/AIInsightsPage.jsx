import { useEffect, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { api } from '../api/client';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';

export function AIInsightsPage() {
  const [insights, setInsights] = useState(null);

  useEffect(() => {
    api.getInsights().then(setInsights);
  }, []);

  return (
    <AppShell
      title="Analytics & AI Insights"
      badgeText="VIDEO_MODEL_OUTPUT + DEMO"
      sidebarFooterTitle="EXPLAINABLE AI"
      sidebarFooterSubtitle="Corridor risk & traffic trends"
    >
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-md">
        <article className="bg-surface-container border border-outline rounded-md p-[20px] shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-outline-variant pb-2">
            <h2 className="font-title text-title-md text-on-surface">Hourly Vehicle Volume &amp; Risk Index</h2>
            <span className="font-mono text-mono-sm text-secondary">DEMO DATA</span>
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={insights?.hourly_traffic || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E6ECF4" />
                <XAxis dataKey="hour" stroke="#52657A" fontSize={12} />
                <YAxis stroke="#52657A" fontSize={12} />
                <Tooltip />
                <Area type="monotone" dataKey="vehicles" stroke="#2878F0" fill="#E8F1FE" name="Vehicles/hr" />
                <Area type="monotone" dataKey="risk_score" stroke="#0F766E" fill="#0F766E" fillOpacity={0.15} name="Risk Score" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="bg-surface-container border border-outline rounded-md p-[20px] shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between border-b border-outline-variant pb-2">
            <h2 className="font-title text-title-md text-on-surface">Corridor Segment Risk Scores</h2>
            <span className="font-mono text-mono-sm text-on-primary-container">0–100 SCALE</span>
          </div>
          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={insights?.corridor_risk_scores || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E6ECF4" />
                <XAxis dataKey="corridor" stroke="#52657A" fontSize={11} />
                <YAxis stroke="#52657A" fontSize={12} domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="score" fill="#142B4B" radius={[6, 6, 0, 0]} name="Risk Score" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>

      <section className="bg-surface-container border border-outline rounded-md p-[20px] shadow-sm flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-outline-variant pb-2">
          <h2 className="font-title text-title-md text-on-surface">Explainable AI Safety Recommendations</h2>
          <span className="font-mono text-mono-sm text-secondary">{insights?.provenance || 'DEMO DATA'}</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(insights?.recommendations || []).map((rec) => (
            <article key={rec.id} className="bg-surface-container-high border border-outline rounded-md p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-mono-sm text-on-primary-container">{rec.id}</span>
                <StatusBadge status={rec.impact === 'High Priority' ? 'high' : 'moderate'} />
              </div>
              <h3 className="font-title text-title-md text-on-surface">{rec.title}</h3>
              <span className="font-mono text-mono-sm text-secondary">{rec.corridor}</span>
              <p className="font-body text-table-md text-on-surface-variant">{rec.rationale}</p>
            </article>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
