const STATUS_CLASS_MAP = {
  Paid: 'is-paid',
  Pending: 'is-pending',
  Partial: 'is-partial',
  Overdue: 'is-overdue',
};

export default function StatusBadge({ status }) {
  const modifier = STATUS_CLASS_MAP[status] || 'is-pending';

  return (
    <span className={`status-badge ${modifier}`}>
      <span className="status-dot" aria-hidden="true" />
      {status}
    </span>
  );
}
