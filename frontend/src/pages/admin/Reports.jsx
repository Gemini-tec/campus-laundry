import { Link } from "react-router-dom";
import "./Reports.css";

const monthlyRevenue = [
  { month: "Jul", amount: 2850 },
  { month: "Aug", amount: 3420 },
  { month: "Sep", amount: 3980 },
  { month: "Oct", amount: 4210 },
  { month: "Nov", amount: 4650 },
  { month: "Dec", amount: 9340 },
];

const packagePerformance = [
  {
    name: "½ Basket",
    orders: 42,
    revenue: "KSh 7,560",
    percentage: 33,
  },
  {
    name: "¾ Basket",
    orders: 58,
    revenue: "KSh 14,500",
    percentage: 45,
  },
  {
    name: "Full Basket",
    orders: 28,
    revenue: "KSh 8,400",
    percentage: 22,
  },
];

function Reports() {
  const maxRevenue = Math.max(...monthlyRevenue.map((item) => item.amount));

  return (
    <main className="admin-reports-page">
      <section className="admin-reports-header">
        <div>
          <span className="admin-eyebrow">ADMIN PORTAL</span>
          <h1>Earnings & Reports</h1>
          <p>
            Monitor revenue, order performance, package activity, and overall
            laundry business performance.
          </p>
        </div>

        <Link to="/admin/dashboard" className="admin-secondary-button">
          Back to Dashboard
        </Link>
      </section>

      <section className="admin-report-summary">
        <article>
          <span>Total Revenue</span>
          <strong>KSh 38,450</strong>
          <small>All completed payments</small>
        </article>

        <article>
          <span>This Month</span>
          <strong>KSh 9,340</strong>
          <small>December 2026</small>
        </article>

        <article>
          <span>Total Orders</span>
          <strong>128</strong>
          <small>All-time orders</small>
        </article>

        <article>
          <span>Average Order</span>
          <strong>KSh 300</strong>
          <small>Average completed order</small>
        </article>
      </section>

      <section className="admin-report-grid">
        <article className="admin-report-panel admin-revenue-panel">
          <div className="admin-report-panel-header">
            <div>
              <h2>Revenue Overview</h2>
              <p>Monthly completed-payment revenue.</p>
            </div>

            <select defaultValue="6-months" aria-label="Revenue period">
              <option value="6-months">Last 6 Months</option>
              <option value="12-months">Last 12 Months</option>
            </select>
          </div>

          <div className="admin-revenue-chart">
            <div className="revenue-axis">
              <span>KSh 10k</span>
              <span>KSh 7.5k</span>
              <span>KSh 5k</span>
              <span>KSh 2.5k</span>
              <span>KSh 0</span>
            </div>

            <div className="revenue-bars">
              {monthlyRevenue.map((item) => (
                <div className="revenue-bar-column" key={item.month}>
                  <span className="revenue-value">
                    KSh {(item.amount / 1000).toFixed(1)}k
                  </span>

                  <div className="revenue-bar-track">
                    <div
                      className="revenue-bar"
                      style={{
                        height: `${(item.amount / maxRevenue) * 100}%`,
                      }}
                    ></div>
                  </div>

                  <span className="revenue-month">{item.month}</span>
                </div>
              ))}
            </div>
          </div>
        </article>

        <article className="admin-report-panel">
          <div className="admin-report-panel-header">
            <div>
              <h2>Package Performance</h2>
              <p>Orders and revenue by package.</p>
            </div>
          </div>

          <div className="package-performance-list">
            {packagePerformance.map((packageItem) => (
              <div className="package-performance-item" key={packageItem.name}>
                <div className="package-performance-top">
                  <strong>{packageItem.name}</strong>
                  <span>{packageItem.orders} orders</span>
                </div>

                <div className="package-performance-bar">
                  <div
                    style={{ width: `${packageItem.percentage}%` }}
                  ></div>
                </div>

                <div className="package-performance-bottom">
                  <span>{packageItem.percentage}% of orders</span>
                  <strong>{packageItem.revenue}</strong>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="admin-report-grid">
        <article className="admin-report-panel">
          <div className="admin-report-panel-header">
            <div>
              <h2>Order Performance</h2>
              <p>Current order distribution by status.</p>
            </div>
          </div>

          <div className="order-performance">
            <div>
              <span className="performance-number">128</span>
              <span>Total Orders</span>
            </div>

            <div>
              <span className="performance-number performance-active">
                24
              </span>
              <span>In Progress</span>
            </div>

            <div>
              <span className="performance-number performance-success">
                96
              </span>
              <span>Delivered</span>
            </div>

            <div>
              <span className="performance-number performance-pending">
                8
              </span>
              <span>Pending</span>
            </div>
          </div>
        </article>

        <article className="admin-report-panel">
          <div className="admin-report-panel-header">
            <div>
              <h2>Quick Reports</h2>
              <p>Useful administrative summaries.</p>
            </div>
          </div>

          <div className="quick-report-list">
            <button type="button">
              <span>Payment Report</span>
              <small>View completed and failed payments →</small>
            </button>

            <button type="button">
              <span>Order Report</span>
              <small>Review order activity and statuses →</small>
            </button>

            <button type="button">
              <span>Customer Report</span>
              <small>Review customer activity and spending →</small>
            </button>
          </div>
        </article>
      </section>

      <section className="admin-report-info">
        <div className="report-info-icon">↗</div>

        <div>
          <strong>Reporting data</strong>
          <p>
            Revenue and order statistics will be connected to real payment and
            order records when the admin dashboard is integrated with Django.
          </p>
        </div>

        <Link to="/admin/payments">View Payments →</Link>
      </section>
    </main>
  );
}

export default Reports;
