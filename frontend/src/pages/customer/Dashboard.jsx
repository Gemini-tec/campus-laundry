import { Link } from "react-router-dom";
import "./Dashboard.css";

const stats = [
  {
    label: "Active Orders",
    value: "1",
    detail: "Currently in progress",
  },
  {
    label: "Completed Orders",
    value: "4",
    detail: "Successfully delivered",
  },
  {
    label: "Total Spent",
    value: "KSh 1,180",
    detail: "Across your orders",
  },
];

const currentOrder = {
  id: "CL-0008",
  package: "¾ Basket",
  total: "KSh 250",
  status: "Washing",
  location: "Campus Pickup Point",
  pickup: "Today, 5:30 PM",
};

const recentOrders = [
  {
    id: "CL-0007",
    package: "Full Basket",
    date: "Dec 16, 2026",
    amount: "KSh 300",
    status: "Delivered",
  },
  {
    id: "CL-0006",
    package: "½ Basket",
    date: "Dec 13, 2026",
    amount: "KSh 180",
    status: "Delivered",
  },
  {
    id: "CL-0005",
    package: "¾ Basket",
    date: "Dec 10, 2026",
    amount: "KSh 250",
    status: "Delivered",
  },
];

function Dashboard() {
  return (
    <main className="customer-dashboard">
      <section className="customer-dashboard-section">
        <div className="customer-dashboard-container">
          <div className="dashboard-header">
            <div>
              <span className="dashboard-eyebrow">
                CUSTOMER PORTAL
              </span>

              <h1>Welcome back, John.</h1>

              <p>
                Here's an overview of your laundry orders and recent
                activity.
              </p>
            </div>

            <Link
              to="/customer/new-order"
              className="dashboard-new-order"
            >
              + New Order
            </Link>
          </div>

          <div className="dashboard-stats">
            {stats.map((stat) => (
              <article className="dashboard-stat" key={stat.label}>
                <span>{stat.label}</span>

                <strong>{stat.value}</strong>

                <p>{stat.detail}</p>
              </article>
            ))}
          </div>

          <div className="dashboard-grid">
            <section className="dashboard-current-order">
              <div className="dashboard-section-header">
                <div>
                  <span className="dashboard-section-label">
                    CURRENT ORDER
                  </span>

                  <h2>Order #{currentOrder.id}</h2>
                </div>

                <Link to="/customer/track-order">
                  Track Order
                </Link>
              </div>

              <div className="current-order-details">
                <div>
                  <span>Package</span>
                  <strong>{currentOrder.package}</strong>
                </div>

                <div>
                  <span>Total</span>
                  <strong>{currentOrder.total}</strong>
                </div>

                <div>
                  <span>Pickup</span>
                  <strong>{currentOrder.pickup}</strong>
                </div>

                <div>
                  <span>Location</span>
                  <strong>{currentOrder.location}</strong>
                </div>
              </div>

              <div className="current-order-status">
                <div className="status-heading">
                  <span>Current status</span>

                  <strong>{currentOrder.status}</strong>
                </div>

                <div className="status-progress">
                  <div className="status-progress-bar">
                    <span />
                  </div>

                  <div className="status-progress-labels">
                    <span>Accepted</span>
                    <span>Picked Up</span>
                    <span>Washing</span>
                    <span>Ready</span>
                    <span>Delivered</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="dashboard-quick-actions">
              <div className="dashboard-section-header">
                <div>
                  <span className="dashboard-section-label">
                    QUICK ACTIONS
                  </span>

                  <h2>Manage your laundry</h2>
                </div>
              </div>

              <div className="quick-action-list">
                <Link to="/customer/new-order">
                  <span className="quick-action-icon">+</span>

                  <div>
                    <strong>New Order</strong>
                    <p>Book a laundry pickup</p>
                  </div>

                  <span className="quick-action-arrow">→</span>
                </Link>

                <Link to="/customer/orders">
                  <span className="quick-action-icon">▣</span>

                  <div>
                    <strong>My Orders</strong>
                    <p>View your order history</p>
                  </div>

                  <span className="quick-action-arrow">→</span>
                </Link>

                <Link to="/customer/payments">
                  <span className="quick-action-icon">KSh</span>

                  <div>
                    <strong>Payments</strong>
                    <p>View payment history</p>
                  </div>

                  <span className="quick-action-arrow">→</span>
                </Link>

                <Link to="/customer/notifications">
                  <span className="quick-action-icon">!</span>

                  <div>
                    <strong>Notifications</strong>
                    <p>Check your latest updates</p>
                  </div>

                  <span className="quick-action-arrow">→</span>
                </Link>
              </div>
            </section>
          </div>

          <section className="dashboard-recent">
            <div className="dashboard-section-header">
              <div>
                <span className="dashboard-section-label">
                  ORDER HISTORY
                </span>

                <h2>Recent orders</h2>
              </div>

              <Link to="/customer/orders">View all</Link>
            </div>

            <div className="recent-orders-table">
              <div className="recent-orders-head">
                <span>Order</span>
                <span>Package</span>
                <span>Date</span>
                <span>Amount</span>
                <span>Status</span>
              </div>

              {recentOrders.map((order) => (
                <Link
                  to={`/customer/orders/${order.id}`}
                  className="recent-order-row"
                  key={order.id}
                >
                  <strong>#{order.id}</strong>

                  <span>{order.package}</span>

                  <span>{order.date}</span>

                  <span>{order.amount}</span>

                  <span className="order-status delivered">
                    {order.status}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
