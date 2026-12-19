import {
  BarChart3,
  Boxes,
  FileText,
  LayoutDashboard,
  Package,
  ReceiptIndianRupee,
  Settings,
  ShoppingCart,
  Store,
  Truck,
  Users,
  X,
} from 'lucide-react';
import { CURRENT_TENANT, NAV_ITEMS } from '../../data/dashboardData';

const ICON_MAP = {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  FileText,
  Truck,
  Boxes,
  BarChart3,
  Settings,
};

export default function Sidebar({ activeNav, onSelectNav, isOpen, onClose }) {
  const handleSelect = (id) => {
    onSelectNav(id);
    onClose();
  };

  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? 'is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className={`sidebar ${isOpen ? 'is-open' : ''}`} aria-label="Primary Navigation">
        <div className="sidebar-header">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">
              <ReceiptIndianRupee size={20} strokeWidth={2.2} />
            </div>
            <div className="brand-text">
              <span className="brand-name">SmartBill</span>
              <span className="brand-tagline">POS &amp; Billing</span>
            </div>
          </div>

          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <span className="sidebar-nav-label">Menu</span>
          {NAV_ITEMS.map((item) => {
            const Icon = ICON_MAP[item.icon];
            const isActive = activeNav === item.id;

            return (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${isActive ? 'is-active' : ''}`}
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon size={18} strokeWidth={isActive ? 2.2 : 1.85} className="nav-item-icon" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="tenant-card">
            <div className="tenant-icon" aria-hidden="true">
              <Store size={17} />
            </div>
            <div className="tenant-info">
              <div className="tenant-name">{CURRENT_TENANT.shopName}</div>
              <div className="tenant-meta">{CURRENT_TENANT.category}</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
