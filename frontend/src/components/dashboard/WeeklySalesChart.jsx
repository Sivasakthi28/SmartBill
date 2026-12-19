import { useState } from 'react';
import { formatCompactINR, formatCurrency } from '../../utils/formatters';

export default function WeeklySalesChart({ data }) {
  const defaultActive = data.find((d) => d.isToday)?.day || data[data.length - 1]?.day;
  const [hoveredDay, setHoveredDay] = useState(null);

  const totalSales = data.reduce((sum, item) => sum + item.sales, 0);
  const averageSales = Math.round(totalSales / data.length);
  const maxSale = Math.max(...data.map((d) => d.sales));
  const yAxisMax = Math.ceil(maxSale / 15000) * 15000;
  const yTicks = [yAxisMax, Math.round(yAxisMax * 0.66), Math.round(yAxisMax * 0.33), 0];

  const activeDay = hoveredDay || defaultActive;

  return (
    <section className="card section-card" aria-labelledby="weekly-sales-title">
      <div className="section-header">
        <div>
          <h2 id="weekly-sales-title" className="section-title">
            Weekly Sales Overview
          </h2>
          <p className="section-subtitle">Daily revenue across the last 7 days</p>
        </div>

        <div className="chart-summary-row">
          <div className="chart-summary-item">
            <span className="chart-summary-label">Total Revenue</span>
            <span className="chart-summary-value tabular-nums">{formatCurrency(totalSales)}</span>
          </div>
          <div className="chart-summary-item">
            <span className="chart-summary-label">Daily Avg</span>
            <span className="chart-summary-value tabular-nums">{formatCurrency(averageSales)}</span>
          </div>
        </div>
      </div>

      <div className="chart-container" onMouseLeave={() => setHoveredDay(null)}>
        <div className="chart-y-axis tabular-nums" aria-hidden="true">
          {yTicks.map((tick) => (
            <span key={tick}>{tick === 0 ? '₹0' : formatCompactINR(tick)}</span>
          ))}
        </div>

        <div className="chart-plot">
          <div className="chart-grid-lines" aria-hidden="true">
            {yTicks.map((tick) => (
              <div key={tick} className="chart-grid-line" />
            ))}
          </div>

          <div className="chart-bars" role="list" aria-label="Daily sales bars">
            {data.map((item) => {
              const heightPercent = Math.max((item.sales / yAxisMax) * 100, 4);
              const isHighlighted = hoveredDay === item.day;
              const showTooltip = activeDay === item.day;

              return (
                <div
                  key={item.day}
                  role="listitem"
                  tabIndex={0}
                  className={`chart-bar-col ${isHighlighted ? 'is-active' : ''}`}
                  onMouseEnter={() => setHoveredDay(item.day)}
                  onFocus={() => setHoveredDay(item.day)}
                  onBlur={() => setHoveredDay(null)}
                  aria-label={`${item.day}, ${item.label}: ${formatCurrency(item.sales)} from ${item.invoices} invoices`}
                >
                  <div className="chart-bar-track">
                    <div
                      className={`chart-bar ${item.isToday ? 'is-today' : ''}`}
                      style={{ height: `${heightPercent}%` }}
                    >
                      {showTooltip && (
                        <div className="chart-tooltip tabular-nums" role="status">
                          <div className="chart-tooltip-amount">{formatCurrency(item.sales)}</div>
                          <div className="chart-tooltip-meta">
                            {item.label} · {item.invoices} bills
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <span className={`chart-x-label ${item.isToday ? 'is-today' : ''}`}>
                    {item.day}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
