import { Link } from "react-router-dom";
import "./TrackOrder.css";

const steps = [
  {
    label: "Order Placed",
    description: "Your laundry order has been received.",
    completed: true,
  },
  {
    label: "Accepted",
    description: "Our laundry team has accepted your order.",
    completed: true,
  },
  {
    label: "Picked Up",
    description: "Your laundry has been collected.",
    completed: true,
  },
  {
    label: "Washing",
    description: "Your laundry is currently being washed.",
    completed: true,
    current: true,
  },
  {
    label: "Ready",
    description: "Your clean laundry will be prepared for delivery.",
    completed: false,
  },
  {
    label: "Out for Delivery",
    description: "Your laundry will be on its way to you.",
    completed: false,
  },
  {
    label: "Delivered",
    description: "Your laundry has been returned to you.",
    completed: false,
  },
];

function TrackOrder() {
  return (
    <main className="customer-track-page">
      <section className="customer-track-section">
        <div className="customer-track-container">
          <div className="customer-track-header">
            <div>
              <Link
                to="/customer/orders"
                className="customer-track-back"
              >
                ← Back to My Orders
              </Link>

              <span className="customer-track-eyebrow">
                ORDER TRACKING
              </span>

              <h1>Track your laundry</h1>

              <p>
                Follow your order from pickup to delivery in real
                time.
              </p>
            </div>

            <div className="tracked-order-number">
              <span>ORDER</span>
              <strong>#CL-0008</strong>
            </div>
          </div>

          <div className="tracking-layout">
            <section className="tracking-main-card">
              <div className="tracking-card-header">
                <div>
                  <span className="tracking-label">
                    CURRENT STATUS
                  </span>

                  <h2>Your laundry is being washed</h2>

                  <p>
                    Our laundry team is currently processing your
                    order.
                  </p>
                </div>

                <span className="tracking-status-badge">
                  Washing
                </span>
              </div>

              <div className="tracking-timeline">
                {steps.map((step, index) => (
                  <div
                    className={`tracking-step ${
                      step.completed ? "completed" : ""
                    } ${step.current ? "current" : ""}`}
                    key={step.label}
                  >
                    <div className="tracking-step-marker">
                      {step.completed ? "✓" : index + 1}
                    </div>

                    <div className="tracking-step-content">
                      <div className="tracking-step-title">
                        <strong>{step.label}</strong>

                        {step.current && (
                          <span>In progress</span>
                        )}
                      </div>

                      <p>{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <aside className="tracking-sidebar">
              <section className="tracking-info-card">
                <span className="tracking-label">
                  ORDER DETAILS
                </span>

                <h2>Order #CL-0008</h2>

                <div className="tracking-details">
                  <div>
                    <span>Package</span>
                    <strong>¾ Basket</strong>
                  </div>

                  <div>
                    <span>Quantity</span>
                    <strong>1 Basket</strong>
                  </div>

                  <div>
                    <span>Total</span>
                    <strong>KSh 250</strong>
                  </div>

                  <div>
                    <span>Payment</span>
                    <strong className="paid">Paid</strong>
                  </div>
                </div>
              </section>

              <section className="tracking-info-card">
                <span className="tracking-label">
                  PICKUP & DELIVERY
                </span>

                <div className="location-block">
                  <div className="location-icon">P</div>

                  <div>
                    <span>Pickup location</span>
                    <strong>Hostel Area</strong>
                    <p>Hostel A, Room A-204</p>
                  </div>
                </div>

                <div className="location-line" />

                <div className="location-block">
                  <div className="location-icon">D</div>

                  <div>
                    <span>Delivery</span>
                    <strong>Same campus location</strong>
                    <p>After laundry is ready</p>
                  </div>
                </div>
              </section>

              <section className="tracking-help-card">
                <div className="help-icon">?</div>

                <div>
                  <strong>Need help?</strong>

                  <p>
                    Contact us if you have questions about your
                    order.
                  </p>

                  <Link to="/contact">Contact Support →</Link>
                </div>
              </section>
            </aside>
          </div>

          <div className="tracking-bottom-actions">
            <Link
              to="/customer/orders"
              className="tracking-secondary-button"
            >
              ← My Orders
            </Link>

            <Link
              to="/customer/new-order"
              className="tracking-primary-button"
            >
              Place Another Order →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default TrackOrder;
