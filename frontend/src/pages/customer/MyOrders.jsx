import { Link } from "react-router-dom";
import "./MyOrders.css";

const orders = [
  {
    id: "CL-0008",
    package: "¾ Basket",
    quantity: 1,
    date: "Dec 18, 2026",
    pickup: "Today, 5:30 PM",
    amount: "KSh 250",
    status: "Washing",
    statusClass: "washing",
  },
  {
    id: "CL-0007",
    package: "Full Basket",
    quantity: 1,
    date: "Dec 16, 2026",
    pickup: "Dec 16, 4:00 PM",
    amount: "KSh 300",
    status: "Delivered",
    statusClass: "delivered",
  },
  {
    id: "CL-0006",
    package: "½ Basket",
    quantity: 1,
    date: "Dec 13, 2026",
    pickup: "Dec 13, 3:30 PM",
    amount: "KSh 180",
    status: "Delivered",
    statusClass: "delivered",
  },
  {
    id: "CL-0005",
    package: "¾ Basket",
    quantity: 1,
    date: "Dec 10, 2026",
    pickup: "Dec 10, 5:00 PM",
    amount: "KSh 250",
    status: "Delivered",
    statusClass: "delivered",
  },
  {
    id: "CL-0004",
    package: "½ Basket",
    quantity: 2,
    date: "Dec 7, 2026",
    pickup: "Dec 7, 2:00 PM",
    amount: "KSh 360",
    status: "Delivered",
    statusClass: "delivered",
  },
];

function MyOrders() {
  return (
    <main className="my-orders-page">
      <section className="my-orders-section">
        <div className="my-orders-container">
          <div className="my-orders-header">
            <div>
              <Link
                to="/customer/dashboard"
                className="my-orders-back"
              >
                ← Back to Dashboard
              </Link>

              <span className="my-orders-eyebrow">
                CUSTOMER PORTAL
              </span>

              <h1>My Orders</h1>

              <p>
                View your laundry orders, statuses, pickup details,
                and payment amounts.
              </p>
            </div>

            <Link
              to="/customer/new-order"
              className="my-orders-new-button"
            >
              + New Order
            </Link>
          </div>

          <div className="orders-summary">
            <div className="orders-summary-card">
              <span>Total Orders</span>
              <strong>5</strong>
            </div>

            <div className="orders-summary-card">
              <span>Active Orders</span>
              <strong>1</strong>
            </div>

            <div className="orders-summary-card">
              <span>Delivered</span>
              <strong>4</strong>
            </div>
          </div>

          <section className="orders-card">
            <div className="orders-card-header">
              <div>
                <span className="orders-section-label">
                  ORDER HISTORY
                </span>

                <h2>All orders</h2>
              </div>

              <select defaultValue="all" aria-label="Filter orders">
                <option value="all">All Orders</option>
                <option value="active">Active</option>
                <option value="delivered">Delivered</option>
              </select>
            </div>

            <div className="orders-list">
              {orders.map((order) => (
                <article className="order-item" key={order.id}>
                  <div className="order-main">
                    <div className="order-number">
                      <span>ORDER</span>
                      <strong>#{order.id}</strong>
                    </div>

                    <div className="order-package">
                      <span>Package</span>
                      <strong>
                        {order.package} × {order.quantity}
                      </strong>
                    </div>

                    <div className="order-date">
                      <span>Placed</span>
                      <strong>{order.date}</strong>
                    </div>

                    <div className="order-amount">
                      <span>Amount</span>
                      <strong>{order.amount}</strong>
                    </div>

                    <span
                      className={`order-status ${order.statusClass}`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <div className="order-footer">
                    <span>
                      Pickup: <strong>{order.pickup}</strong>
                    </span>

                    <div className="order-actions">
                      {order.status === "Washing" && (
                        <Link to="/customer/track-order">
                          Track Order
                        </Link>
                      )}

                      <Link to={`/customer/orders/${order.id}`}>
                        View Details →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <div className="orders-help">
            <div>
              <strong>Need to track an order?</strong>
              <p>
                Follow your laundry from pickup through washing to
                delivery.
              </p>
            </div>

            <Link to="/customer/track-order">
              Track an Order →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default MyOrders;
