export function StatusBadge({ status }) {
  const styles = {
    NEW: 'bg-warning text-on-warning',
    INVESTIGATING: 'bg-primary text-on-primary',
    VERIFIED: 'bg-error text-on-error',
    RESOLVED: 'bg-success text-on-success',
    REJECTED: 'bg-surface-container-low text-on-surface-variant border border-outline',
    DEMO: 'bg-primary-container text-on-primary-container',
    'DEMO ACTIVE': 'bg-success text-on-success',
    STANDBY: 'bg-surface-container-low text-on-surface-variant border border-outline',
    READY: 'bg-success text-on-success',
    SIMULATED: 'bg-warning text-on-warning',
    PENDING: 'bg-error text-on-error',
    'Pending Review': 'bg-warning text-on-warning',
    Scheduled: 'bg-primary-container text-on-primary-container',
    Repaired: 'bg-success text-on-success',
    high: 'bg-error text-on-error',
    moderate: 'bg-warning text-on-warning',
    low: 'bg-success text-on-success',
  };
  const cls = styles[status] || 'bg-surface-container-low text-on-surface-variant';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-sm font-label text-label-sm uppercase ${cls}`}>
      {status}
    </span>
  );
}
