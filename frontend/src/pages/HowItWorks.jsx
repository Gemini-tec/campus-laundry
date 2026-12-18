import { Link } from "react-router-dom";
import "./HowItWorks.css";

const steps = [
  {
    number: "01",
    icon: "🧺",
    title: "Choose your laundry package",
    description:
      "Select the basket size that matches the amount of laundry you want us to handle.",
    details: [
      "½ Basket — KSh 180",
      "¾ Basket — KSh 250",
      "Full Basket — KSh 300",
    ],
  },
  {
    number: "02",
    icon: "📍",
    title: "Choose your pickup location",
    description:
      "Tell us where to collect your laundry and choose a convenient pickup time.",
    details: [
      "Select a campus location",
      "Add hostel and room details",
      "Use your GPS location when available",
    ],
  },
  {
    number: "03",
    icon: "💳",
    title: "Make your payment",
    description:
      "Pay securely through M-Pesa using the payment option provided with your order.",
    details: [
      "Enter your M-Pesa number",
      "Receive an STK Push",
      "Get automatic payment confirmation",
    ],
  },
  {
    number: "04",
    icon: "🚚",
    title: "We pick up your laundry",
    description:
      "Our laundry team collects your clothes from the location and time you selected.",
    details: [
      "Pickup confirmation",
      "Order status update",
      "Laundry moves to processing",
    ],
  },
  {
    number: "05",
    icon: "🫧",
    title: "We wash and prepare it",
    description:
      "Your laundry goes through the washing process before being dried and folded.",
    details: [
      "Washing",
      "Drying",
      "Folding and preparation",
    ],
  },
  {
    number: "06",
    icon: "✨",
    title: "Receive your clean laundry",
    description:
      "Once your laundry is ready, we arrange its return and update your order status.",
    details: [
      "Ready notification",
      "Delivery or collection",
      "Order marked as completed",
    ],
  },
];

function HowItWorks() {
  return (
    <main className="how-page">
      <section className="how-hero">
        <div className="how-container">
          <span className="how-eyebrow">HOW IT WORKS</span>

          <h1>
            Laundry from
            <br />
            <span>start to finish.</span>
          </h1>

          <p>
            We've made the laundry process simple. Place your order,
            choose where we should collect it, pay through M-Pesa,
            and follow your laundry until it is ready.
          </p>

          <div className="how-hero-actions">
            <Link to="/register" className="how-btn how-btn-primary">
              Start Your Order
            </Link>

            <Link to="/prices" className="how-btn how-btn-secondary">
              View Prices
            </Link>
          </div>
        </div>
      </section>

      <section className="how-steps-section">
        <div className="how-container">
          <div className="how-section-heading">
            <span className="section-eyebrow">THE PROCESS</span>

            <h2>
              Six simple steps to
              <br />
              cleaner clothes.
            </h2>

            <p>
              Every order follows a clear process so you know what is
              happening with your laundry.
            </p>
          </div>

          <div className="how-steps">
            {steps.map((step, index) => (
              <article className="how-step" key={step.number}>
                <div className="how-step-number">
                  {step.number}
                </div>

                <div className="how-step-icon">
                  {step.icon}
                </div>

                <div className="how-step-content">
                  <span className="how-step-label">
                    STEP {step.number}
                  </span>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                  <ul>
                    {step.details.map((detail) => (
                      <li key={detail}>
                        <span>✓</span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                {index < steps.length - 1 && (
                  <div className="how-step-connector" />
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="how-tracking-section">
        <div className="how-container">
          <div className="how-tracking-card">
            <div className="how-tracking-content">
              <span className="section-eyebrow">
                ALWAYS KNOW WHAT'S HAPPENING
              </span>

              <h2>Track your laundry every step of the way.</h2>

              <p>
                Your order moves through clear status stages. You can
                check its progress from your account and receive
                notifications when something changes.
              </p>

              <Link
                to="/track-order"
                className="how-btn how-btn-primary"
              >
                Track an Order
              </Link>
            </div>

            <div className="status-timeline">
              <div className="status-item completed">
                <span className="status-dot">✓</span>

                <div>
                  <strong>Order Accepted</strong>
                  <small>Your order has been confirmed.</small>
                </div>
              </div>

              <div className="status-line" />

              <div className="status-item completed">
                <span className="status-dot">✓</span>

                <div>
                  <strong>Picked Up</strong>
                  <small>Your laundry has been collected.</small>
                </div>
              </div>

              <div className="status-line" />

              <div className="status-item active">
                <span className="status-dot">●</span>

                <div>
                  <strong>Washing</strong>
                  <small>Your laundry is being processed.</small>
                </div>
              </div>

              <div className="status-line" />

              <div className="status-item">
                <span className="status-dot">○</span>

                <div>
                  <strong>Ready</strong>
                  <small>Your clean laundry is ready.</small>
                </div>
              </div>

              <div className="status-line" />

              <div className="status-item">
                <span className="status-dot">○</span>

                <div>
                  <strong>Delivered</strong>
                  <small>Your laundry has been returned.</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="how-payment-section">
        <div className="how-container">
          <div className="how-payment-grid">
            <div>
              <span className="section-eyebrow">
                SIMPLE & SECURE PAYMENTS
              </span>

              <h2>Pay conveniently with M-Pesa.</h2>

              <p>
                Once your order is ready for payment, use M-Pesa to
                complete the transaction. You'll receive confirmation
                when the payment is successfully processed.
              </p>

              <Link
                to="/prices"
                className="how-btn how-btn-secondary"
              >
                See Package Prices
              </Link>
            </div>

            <div className="payment-card">
              <div className="payment-card-header">
                <span>M-Pesa Payment</span>
                <strong>Campus Laundry</strong>
              </div>

              <div className="payment-amount">
                <small>Amount</small>
                <strong>KSh 250</strong>
              </div>

              <div className="payment-status">
                <span>✓</span>

                <div>
                  <strong>Payment completed</strong>
                  <small>Order payment confirmed</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="how-cta">
        <div className="how-cta-container">
          <div>
            <span className="section-eyebrow">READY?</span>

            <h2>Let's take laundry off your schedule.</h2>

            <p>
              Create your account and place your first laundry order
              today.
            </p>
          </div>

          <Link to="/register" className="how-btn how-btn-light">
            Get Started
          </Link>
        </div>
      </section>
    </main>
  );
}

export default HowItWorks;
