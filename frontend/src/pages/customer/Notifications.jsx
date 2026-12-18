import { Link } from "react-router-dom";
import "./Notifications.css";

const notifications = [
  {
    id: 1,
    type: "order",
    title: "Your order is being washed",
    message:
      "Order #CL-0008 has moved to the Washing stage. We will notify you when it is ready.",
    time: "10 minutes ago",
    unread: true,
    order: "CL-0008",
  },
  {
    id: 2,
    type: "payment",
    title: "Payment received",
    message:
      "Your M-Pesa payment of KSh 250 for order #CL-0008 was completed successfully.",
    time: "1 hour ago",
    unread: true,
    order: "CL-0008",
  },
  {
    id: 3,
    type: "order",
    title: "Laundry picked up",
    message:
      "Your laundry for order #CL-0008 has been picked up and is now on its way to our laundry facility.",
    time: "2 hours ago",
    unread: false,
    order: "CL-0008",
  },
  {
    id: 4,
    type: "order",
    title: "Order accepted",
    message:
      "Your order #CL-0008 has been accepted. Our team will collect your laundry at the scheduled time.",
    time: "Today, 8:15 AM",
    unread: false,
    order: "CL-0008",
  },
  {
    id: 5,
    type: "system",
    title: "Welcome to Campus Laundry",
    message:
      "Your account is ready. You can now place orders, make M-Pesa payments, and track your laundry.",
    time: "Dec 12, 2026",
    unread: false,
    order: null,
  },
];

function Notifications() {
  return (
    <main className="customer-notifications-page">
      <section className="customer-notifications-section">
        <div className="customer-notifications-container">
          <div className="customer-notifications-header">
            <div>
              <Link
                to="/customer/dashboard"
                className="customer-notifications-back"
              >
                ← Back to Dashboard
              </Link>

              <span className="customer-notifications-eyebrow">
                CUSTOMER PORTAL
              </span>

              <h1>Notifications</h1>

              <p>
                Stay updated on your orders, payments, and
                account activity.
              </p>
            </div>

            <button
              type="button"
              className="mark-all-button"
              onClick={() => {}}
            >
              Mark all as read
            </button>
          </div>

          <div className="notifications-summary">
            <div className="notifications-summary-card">
              <span>Unread</span>
              <strong>2</strong>
              <small>Notifications waiting for you</small>
            </div>

            <div className="notifications-summary-card">
              <span>Total Notifications</span>
              <strong>5</strong>
              <small>Recent account activity</small>
            </div>

            <div className="notifications-summary-card">
              <span>Latest Update</span>
              <strong>10 min</strong>
              <small>Your order is being washed</small>
            </div>
          </div>

          <section className="notifications-card">
            <div className="notifications-card-header">
              <div>
                <span className="notifications-section-label">
                  RECENT ACTIVITY
                </span>

                <h2>Your notifications</h2>
              </div>

              <span className="notification-count">
                2 unread
              </span>
            </div>

            <div className="notifications-list">
              {notifications.map((notification) => (
                <article
                  className={`notification-item ${
                    notification.unread ? "unread" : ""
                  }`}
                  key={notification.id}
                >
                  <div
                    className={`notification-icon ${notification.type}`}
                  >
                    {notification.type === "payment"
                      ? "KSh"
                      : notification.type === "system"
                        ? "i"
                        : "✓"}
                  </div>

                  <div className="notification-content">
                    <div className="notification-title-row">
                      <h3>{notification.title}</h3>

                      {notification.unread && (
                        <span className="unread-dot" />
                      )}
                    </div>

                    <p>{notification.message}</p>

                    <div className="notification-meta">
                      <span>{notification.time}</span>

                      {notification.order && (
                        <Link
                          to="/customer/track-order"
                          className="notification-order-link"
                        >
                          Track #{notification.order}
                        </Link>
                      )}
                    </div>
                  </div>

                  {notification.unread && (
                    <button
                      type="button"
                      className="notification-read-button"
                      onClick={() => {}}
                      aria-label="Mark notification as read"
                    >
                      •••
                    </button>
                  )}
                </article>
              ))}
            </div>
          </section>

          <section className="notifications-info">
            <div className="notifications-info-icon">i</div>

            <div>
              <strong>Never miss an order update</strong>

              <p>
                We send notifications when your order status
                changes, when payments are completed, and when
                important account activity occurs.
              </p>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

export default Notifications;
