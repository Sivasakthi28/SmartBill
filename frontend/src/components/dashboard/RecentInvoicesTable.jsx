import { useMemo, useState } from 'react';
import { Eye } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import StatusBadge from './StatusBadge';

const FILTER_OPTIONS = ['All', 'Paid', 'Pending', 'Partial', 'Overdue'];

export default function RecentInvoicesTable({ invoices, onViewInvoice }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredInvoices = useMemo(() => {
    if (activeFilter === 'All') {
      return invoices;
    }
    return invoices.filter((invoice) => invoice.status === activeFilter);
  }, [activeFilter, invoices]);

  return (
    <section className="card invoices-card" aria-labelledby="recent-invoices-title">
      <div className="invoices-card-header">
        <div>
          <h2 id="recent-invoices-title" className="section-title">
            Recent Invoices
          </h2>
          <p className="section-subtitle">Latest GST billing transactions for your shop</p>
        </div>

        <div className="filter-tabs" role="tablist" aria-label="Filter invoices by status">
          {FILTER_OPTIONS.map((status) => (
            <button
              key={status}
              type="button"
              role="tab"
              aria-selected={activeFilter === status}
              className={`filter-tab ${activeFilter === status ? 'is-active' : ''}`}
              onClick={() => setActiveFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="table-scroll">
        <table className="invoices-table">
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Payment</th>
              <th>Date &amp; Time</th>
              <th className="align-right">Amount</th>
              <th>Status</th>
              <th className="align-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredInvoices.length === 0 ? (
              <tr>
                <td colSpan={8} className="empty-table-state">
                  No invoices match the selected status.
                </td>
              </tr>
            ) : (
              filteredInvoices.map((invoice) => (
                <tr key={invoice.id}>
                  <td>
                    <span className="invoice-id tabular-nums">{invoice.id}</span>
                  </td>
                  <td>
                    <div className="customer-cell">
                      <span className="customer-name">{invoice.customer}</span>
                      <span className="customer-phone tabular-nums">{invoice.phone}</span>
                    </div>
                  </td>
                  <td className="tabular-nums cell-nowrap">{invoice.items} items</td>
                  <td>
                    <span className="payment-mode-tag">{invoice.paymentMode}</span>
                  </td>
                  <td className="tabular-nums cell-nowrap">{invoice.date}</td>
                  <td className="align-right">
                    <span className="invoice-amount tabular-nums">
                      {formatCurrency(invoice.amount)}
                    </span>
                  </td>
                  <td>
                    <StatusBadge status={invoice.status} />
                  </td>
                  <td className="align-right">
                    <button
                      type="button"
                      className="table-action-btn"
                      onClick={() => onViewInvoice(invoice)}
                      title={`View ${invoice.id}`}
                      aria-label={`View invoice ${invoice.id}`}
                    >
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
