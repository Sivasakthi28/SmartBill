import { Clock, FileText, IndianRupee, TrendingUp, Users } from 'lucide-react';
import { formatCurrency, formatNumber } from '../../utils/formatters';

const ICON_MAP = {
  IndianRupee,
  FileText,
  Users,
  Clock,
};

export default function StatCard({ label, value, type, delta, comparison, trend, icon, tone }) {
  const Icon = ICON_MAP[icon] || IndianRupee;
  const formattedValue = type === 'currency' ? formatCurrency(value) : formatNumber(value);

  return (
    <article className="card stat-card">
      <div className="stat-card-top">
        <span className="stat-label">{label}</span>
        <div className={`stat-icon-box is-${tone || 'blue'}`} aria-hidden="true">
          <Icon size={18} strokeWidth={2} />
        </div>
      </div>

      <div className="stat-value tabular-nums">{formattedValue}</div>

      <div className="stat-meta">
        <span className={`stat-pill is-${trend === 'warning' ? 'warning' : 'up'}`}>
          {trend === 'up' && <TrendingUp size={11} strokeWidth={2.4} />}
          {delta}
        </span>
        <span>{comparison}</span>
      </div>
    </article>
  );
}
