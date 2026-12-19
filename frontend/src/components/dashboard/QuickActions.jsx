import {
  ChevronRight,
  PackagePlus,
  PlusCircle,
  ReceiptText,
  Truck,
  UserPlus,
} from 'lucide-react';

const ICON_MAP = {
  PlusCircle,
  PackagePlus,
  UserPlus,
  ReceiptText,
  Truck,
};

export default function QuickActions({ actions, onAction }) {
  return (
    <section className="card section-card" aria-labelledby="quick-actions-title">
      <div className="section-header">
        <div>
          <h2 id="quick-actions-title" className="section-title">
            Quick Actions
          </h2>
          <p className="section-subtitle">Common billing &amp; store shortcuts</p>
        </div>
      </div>

      <div className="quick-actions-list">
        {actions.map((action) => {
          const Icon = ICON_MAP[action.icon] || PlusCircle;

          return (
            <button
              key={action.id}
              type="button"
              className={`quick-action-btn ${action.primary ? 'is-primary' : ''}`}
              onClick={() => onAction(action.targetNav)}
            >
              <span className="quick-action-icon" aria-hidden="true">
                <Icon size={18} strokeWidth={2} />
              </span>

              <span className="quick-action-text">
                <div className="quick-action-title">{action.label}</div>
                <div className="quick-action-desc">{action.description}</div>
              </span>

              <ChevronRight size={16} className="quick-action-arrow" aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </section>
  );
}
