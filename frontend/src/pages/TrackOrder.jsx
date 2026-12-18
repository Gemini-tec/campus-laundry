import { useState } from "react";
import "./TrackOrder.css";

const statusSteps = [
  {
    key: "pending",
    label: "Order Placed",
    description: "Your order has been received.",
  },
  {
    key: "accepted",
    label: "Accepted",
    description: "Your laundry order has been accepted.",
  },
  {
    key: "picked_up",
    label: "Picked Up",
    description: "Your laundry has been collected.",
  },
  {
    key: "washing",
    label: "Washing",
    description: "Your laundry is being cleaned.",
  },
  {
    key: "ready",
    label: "Ready",
    description: "Your clean laundry is ready.",
  },
  {
    key: "out_for_delivery",
    label: "Out for Delivery",
    description: "Your laundry is on its way.",
  },
  {
    key: "delivered",
    label: "Delivered",
    description: "Your laundry has been delivered.",
  },
];

const demoOrder = {
  id: "CL-0008",
  package: "¾ Basket",
  quantity: 1,
  total: "KSh 250",
  location: "Campus Pickup Point",
  pickupTime: "Today, 5:30 PM",
  status: "washing",
};

function TrackOrder() {
  const [orderNumber, setOrderNumber] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const value = orderNumber.trim();

    if (!value) {
      setError("Please enter an order number.");
      setOrder(null);
      return;
    }

    setError("");

    /*
     * Temporary frontend demonstration.
     * This will be replaced with the authenticated Django
     * order lookup once the customer portal is connected.
     */
    setOrder({
      ...demoOrder,
      id: value,
    });
  }

  const currentIndex = order
    ? statusSteps.findIndex((step) => step.key === order.status)
    : -1;

  return (
    <main className="track-page">
      <section className="track-hero">
        <div className="track-container">
          <span className="track-eyebrow">ORDER TRACKING</span>

          <h1>
            Know where your
            <br />
            <span>laundry is.</span>
          </h1>

          <p>
            Enter your order number to check the current status of
            your laundry order.
          </p>

          <form className="track-search" onSubmit={handleSubmit}>
            <label htmlFor="order-number">Order number</label>

            <div className="track-search-row">
              <input
                id="order-number"
                type="text"
                value={orderNumber}
                onChange={(event) =>
                  setOrderNumber(event.target.value)
                }
                placeholder="e.g. CL-0008"
              />

              <button type="submit">
                Track Order
                <span>→</span>
              </button>
            </div>
          </form>

          {error && (
            <div className="track-error" role="alert">
              {error}
            </div>
          )}
        </div>
      </section>

      {order && (
        <section className="track-result-section">
          <div className="track-container">
            <div className="track-result-header">
              <div>
                <span className="section-eyebrow">
                  ORDER STATUS
                </span>

                <h2>Order #{order.id}</h2>
              </div>

              <span className="track-current-status">
                {statusSteps[currentIndex]?.label}
              </span>
            </div>

            <div className="track-order-card">
              <div className="track-order-summary">
                <div>
                  <span>Package</span>
                  <strong>{order.package}</strong>
                </div>

                <div>
                  <span>Quantity</span>
                  <strong>{order.quantity}</strong>
                </div>

                <div>
                  <span>Total</span>
                  <strong>{order.total}</strong>
                </div>

                <div>
                  <span>Pickup</span>
                  <strong>{order.pickupTime}</strong>
                </div>
              </div>

              <div className="track-location">
                <span>Pickup location</span>
                <strong>{order.location}</strong>
              </div>

              <div className="track-timeline">
                {statusSteps.map((step, index) => {
                  const completed = index <= currentIndex;
                  const current = index === currentIndex;

                  return (
                    <div
                      className={`track-step ${
                        completed ? "completed" : ""
                      } ${current ? "current" : ""}`}
                      key={step.key}
                    >
                      <div className="track-step-marker">
                        {completed ? "✓" : index + 1}
                      </div>

                      <div className="track-step-content">
                        <strong>{step.label}</strong>

                        <p>{step.description}</p>
                      </div>

                      {index < statusSteps.length - 1 && (
                        <div className="track-step-line" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="track-info-section">
        <div className="track-container">
          <div className="track-info-grid">
            <article>
              <div className="track-info-icon">📦</div>

              <h3>Every order has a status</h3>

              <p>
                Follow your laundry from the moment you place an
                order until it is delivered.
              </p>
            </article>

            <article>
              <div className="track-info-icon">📍</div>

              <h3>Pickup location matters</h3>

              <p>
                Your selected campus location helps our team know
                exactly where to collect your laundry.
              </p>
            </article>

            <article>
              <div className="track-info-icon">🔔</div>

              <h3>Stay updated</h3>

              <p>
                Your account will receive notifications as your order
                moves through each stage.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}

export default TrackOrder;
