import { Link } from "react-router-dom";
import "./Dashboard.css";

const stats = [
  {
    label: "Total Orders",
    value: "128",
    detail: "+12% this month",
  },
  {
    label: "Active Orders",
    value: "24",
    detail: "Currently processing",
  },
  {
    label: "Total Customers",
    value: "86",
    detail: "+8 this month",
  },
  {
    label: "Total Revenue",
    value: "KSh 38,450",
    detail: "+15% this month",
  },
];

const recentOrders = [
  {
    id: "#CL-0128",
    customer: "John Kamadi",
    package: "¾ Basket",
    amount: "KSh 250",
    status: "Washing",
  },
  {
    id: "#CL-0127",
    customer: "Mary Wanjiku",
    package: "Full Basket",
    amount: "KSh 300",
    status: "Ready",
  },
  {
    id: "#CL-0126",
    customer: "Brian Otieno",
    package: "½ Basket",
    amount: "KSh 180",
    status: "Picked Up",
  },
  {
    id: "#CL-0125",
    customer: "Faith Achieng",
    package: "¾ Basket",
    amount: "KSh 250",
    status: "Delivered",
  },
];

const statusClass = {
  Washing: "status-washing",
  Ready: "status-ready",
  "Picked Up": "status-picked",
  Delivered: "status-delivered",
};

function Dashboard() {
  return (
    <main className="admin-dashboard">
      <section className="admin-dashboard-header">
        <div>
          <span className="admin-eyebrow">ADMIN PORTAL</span>
          <h1>Dashboard</h1>
          <p>
            Monitor laundry operations, orders, customers, and payments from
            one place.
          </p>
        </div>

        <Link to="/admin/orders" className="admin-primary-button">
          View Orders
        </Link>
      </section>

      <section className="admin-stats-grid">
        {stats.map((stat) => (
          <article className="admin-stat-card" key={stat.label}>
            <span>{stat.label}</span>
            <strong>{stat.value}</strong>
            <small>{stat.detail}</small>
          </article>
        ))}
      </section>

      <section className="admin-dashboard-grid">
        <article className="admin-panel admin-orders-panel">
          <div className="admin-panel-header">
            <div>
              <h2>Recent Orders</h2>
              <p>Latest laundry orders from customers.</p>
            </div>

            <Link to="/admin/orders">View all</Link>
          </div>

          <div className="admin-table-wrapper">
            <table className="admin-orders-table">
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Package</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.customer}</td>
                    <td>{order.package}</td>
                    <td>{order.amount}</td>
                    <td>
                      <span
                        className={`admin-status ${
                          statusClass[order.status] || ""
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="admin-panel admin-quick-panel">
          <div className="admin-panel-header">
            <div>
              <h2>Quick Actions</h2>
              <p>Manage the most important areas.</p>
            </div>
          </div>

          <div className="admin-quick-actions">
            <Link to="/admin/orders">
              <strong>Orders</strong>
              <span>Manage laundry orders</span>
            </Link>

            <Link to="/admin/customers">
              <strong>Customers</strong>
              <span>View customer accounts</span>
            </Link>

            <Link to="/admin/packages">
              <strong>Packages</strong>
              <span>Manage prices and packages</span>
            </Link>

            <Link to="/admin/payments">
              <strong>Payments</strong>
              <span>Review M-Pesa payments</span>
            </Link>
          </div>
        </article>
      </section>

      <section className="admin-overview-grid">
        <article className="admin-overview-card">
          <span>Pending Payments</span>
          <strong>7</strong>
          <p>Payments awaiting confirmation.</p>
          <Link to="/admin/payments">Review payments →</Link>
        </article>

        <article className="admin-overview-card">
          <span>Orders Ready</span>
          <strong>6</strong>
          <p>Laundry waiting for delivery.</p>
          <Link to="/admin/orders">Manage orders →</Link>
        </article>

        <article className="admin-overview-card">
          <span>Customer Feedback</span>
          <strong>12</strong>
          <p>Recent reviews submitted by customers.</p>
          <Link to="/admin/feedback">View feedback →</Link>
        </article>
      </section>
    </main>
  );
}

export default Dashboard;
