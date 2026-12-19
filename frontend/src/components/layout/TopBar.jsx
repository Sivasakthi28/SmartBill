import { CalendarDays, Menu, Plus } from 'lucide-react';
import { CURRENT_TENANT } from '../../data/dashboardData';

export default function TopBar({ title, subtitle, onOpenMenu, onNewSale }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="menu-toggle-btn"
          onClick={onOpenMenu}
          aria-label="Open navigation menu"
        >
          <Menu size={19} />
        </button>

        <div className="topbar-heading">
          <h1 className="topbar-title">{title}</h1>
          {subtitle && <p className="topbar-subtitle">{subtitle}</p>}
        </div>
      </div>

      <div className="topbar-right">
        <div className="date-pill" aria-label="Today's date">
          <CalendarDays size={14} />
          <span>Sat, 19 Dec 2026</span>
        </div>

        <button type="button" className="btn btn-primary topbar-cta" onClick={onNewSale}>
          <Plus size={16} strokeWidth={2.4} />
          <span className="topbar-cta-label">New Sale</span>
        </button>

        <div className="user-avatar" title={`${CURRENT_TENANT.ownerName} • ${CURRENT_TENANT.shopName}`}>
          {CURRENT_TENANT.initials}
        </div>
      </div>
    </header>
  );
}
