import { useState } from 'react';
import { ArrowLeft, Layers } from 'lucide-react';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import StatCard from './components/dashboard/StatCard';
import WeeklySalesChart from './components/dashboard/WeeklySalesChart';
import QuickActions from './components/dashboard/QuickActions';
import RecentInvoicesTable from './components/dashboard/RecentInvoicesTable';
import {
  CURRENT_TENANT,
  KPI_METRICS,
  NAV_ITEMS,
  QUICK_ACTIONS,
  RECENT_INVOICES,
  WEEKLY_SALES,
} from './data/dashboardData';

export default function App() {
  const [activeNav, setActiveNav] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const activeItem = NAV_ITEMS.find((item) => item.id === activeNav) || NAV_ITEMS[0];
  const isDashboard = activeNav === 'dashboard';

  return (
    <div className="app-shell">
      <Sidebar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="main-wrapper">
        <TopBar
          title={activeItem.label}
          subtitle={
            isDashboard
              ? `${CURRENT_TENANT.shopName} · ${CURRENT_TENANT.branch}`
              : 'Module planned for the next phase'
          }
          onOpenMenu={() => setIsSidebarOpen(true)}
          onNewSale={() => setActiveNav('new-sale')}
        />

        <main className="main-content">
          {isDashboard ? (
            <div className="dashboard-stack">
              <section className="kpi-grid" aria-label="Key business metrics">
                {KPI_METRICS.map((metric) => (
                  <StatCard key={metric.id} {...metric} />
                ))}
              </section>

              <div className="overview-grid">
                <WeeklySalesChart data={WEEKLY_SALES} />
                <QuickActions actions={QUICK_ACTIONS} onAction={setActiveNav} />
              </div>

              <RecentInvoicesTable
                invoices={RECENT_INVOICES}
                onViewInvoice={() => setActiveNav('invoices')}
              />
            </div>
          ) : (
            <section className="card placeholder-card">
              <div className="placeholder-icon" aria-hidden="true">
                <Layers size={24} />
              </div>
              <h2 className="placeholder-title">{activeItem.label} module coming next</h2>
              <p className="placeholder-text">
                This initial build focuses only on the SmartBill frontend dashboard. The{' '}
                {activeItem.label} screen will be implemented in the next step.
              </p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setActiveNav('dashboard')}
              >
                <ArrowLeft size={16} />
                <span>Back to Dashboard</span>
              </button>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
