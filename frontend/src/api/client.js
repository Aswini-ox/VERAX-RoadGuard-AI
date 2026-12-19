const API_BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(errText || `Request failed: ${res.status}`);
  }
  return res.json();
}

export const api = {
  health: () => request('/health'),
  login: (payload) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  getOverview: () => request('/overview'),
  getCameras: () => request('/cameras'),
  getIncidents: (status) =>
    request(`/incidents${status && status !== 'ALL' ? `?status=${encodeURIComponent(status)}` : ''}`),
  updateIncidentStatus: (id, status, reviewer = 'Operator (DEMO)') =>
    request(`/incidents/${encodeURIComponent(id)}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, reviewer }),
    }),
  addIncidentNote: (id, note) =>
    request(`/incidents/${encodeURIComponent(id)}/notes`, {
      method: 'POST',
      body: JSON.stringify({ note }),
    }),
  getVehicles: (category = 'all', search = '') => {
    const params = new URLSearchParams();
    if (category && category !== 'all') params.set('category', category);
    if (search.trim()) params.set('search', search.trim());
    const qs = params.toString();
    return request(`/vehicles${qs ? `?${qs}` : ''}`);
  },
  getVehiclesCsvUrl: () => `${API_BASE}/vehicles/export`,
  getMapSegments: (severity = 'all') =>
    request(`/map/segments${severity && severity !== 'all' ? `?severity=${encodeURIComponent(severity)}` : ''}`),
  getInsights: () => request('/insights'),
  getInspections: () => request('/inspections'),
  updateInspection: (id, status, notes) =>
    request(`/inspections/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify({ status, notes }),
    }),
  getDemoStatus: () => request('/demo'),
  runDemoAction: (action) =>
    request('/demo/action', { method: 'POST', body: JSON.stringify({ action }) }),
  getDataSources: () => request('/data-sources'),
  toggleDataSource: (id) =>
    request(`/data-sources/${encodeURIComponent(id)}/toggle`, { method: 'PATCH' }),
  updateSettings: (payload) =>
    request('/settings', { method: 'PATCH', body: JSON.stringify(payload) }),
};
