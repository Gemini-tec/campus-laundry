import { Link } from "react-router-dom";
import "./Prices.css";

const packages = [
  {
    name: "½ Basket",
    price: "180",
    description: "Perfect for a smaller laundry load.",
    features: [
      "Wash & fold",
      "Scheduled pickup",
      "Order tracking",
      "M-Pesa payment",
    ],
  },
  {
    name: "¾ Basket",
    price: "250",
    description: "A balanced option for your weekly laundry.",
    features: [
      "Wash & fold",
      "Scheduled pickup",
      "Order tracking",
      "M-Pesa payment",
    ],
    popular: true,
  },
  {
    name: "Full Basket",
    price: "300",
    description: "Ideal for a larger laundry load.",
    features: [
      "Wash & fold",
      "Scheduled pickup",
      "Order tracking",
      "M-Pesa payment",
    ],
  },
];

function Prices() {
  return (
    <main className="prices-page">
      <section className="prices-hero">
        <div className="prices-container">
          <span className="prices-eyebrow">SIMPLE PRICING</span>

          <h1>
            Laundry packages
            <br />
            <span>that fit your needs.</span>
          </h1>

          <p>
            Choose the basket size that works for you. Our pricing is
            straightforward, with no complicated packages.
          </p>
        </div>
      </section>

      <section className="prices-section">
        <div className="prices-container">
          <div className="pricing-grid">
            {packages.map((pkg) => (
              <article
                className={`pricing-card ${
                  pkg.popular ? "pricing-card-featured" : ""
                }`}
                key={pkg.name}
              >
                {pkg.popular && (
                  <span className="popular-badge">
                    Popular choice
                  </span>
                )}

                <div className="pricing-card-header">
                  <span className="pricing-package-name">
                    {pkg.name}
                  </span>

                  <div className="pricing-amount">
                    <small>KSh</small>
                    <strong>{pkg.price}</strong>
                  </div>

                  <p>{pkg.description}</p>
                </div>

                <div className="pricing-divider" />

                <ul className="pricing-features">
                  {pkg.features.map((feature) => (
                    <li key={feature}>
                      <span>✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/register"
                  className={`pricing-button ${
                    pkg.popular
                      ? "pricing-button-primary"
                      : "pricing-button-secondary"
                  }`}
                >
                  Choose {pkg.name}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pricing-info-section">
        <div className="prices-container">
          <div className="pricing-info-grid">
            <article className="pricing-info-card">
              <div className="pricing-info-icon">🚚</div>

              <div>
                <h3>Pickup & drop-off</h3>
                <p>
                  Choose a convenient campus location and pickup time
                  when placing your order.
                </p>
              </div>
            </article>

            <article className="pricing-info-card">
              <div className="pricing-info-icon">📍</div>

              <div>
                <h3>Location support</h3>
                <p>
                  Provide your hostel, room details, campus location,
                  or GPS position.
                </p>
              </div>
            </article>

            <article className="pricing-info-card">
              <div className="pricing-info-icon">💳</div>

              <div>
                <h3>Secure M-Pesa payment</h3>
                <p>
                  Pay through M-Pesa and receive automatic payment
                  confirmation.
                </p>
              </div>
            </article>

            <article className="pricing-info-card">
              <div className="pricing-info-icon">🔔</div>

              <div>
                <h3>Order notifications</h3>
                <p>
                  Receive updates as your laundry moves through each
                  stage of the process.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="prices-faq-section">
        <div className="prices-container">
          <div className="section-heading">
            <span className="section-eyebrow">GOOD TO KNOW</span>

            <h2>Questions about our pricing?</h2>

            <p>
              Here are a few things to keep in mind before placing
              your order.
            </p>
          </div>

          <div className="pricing-faq-grid">
            <article>
              <h3>Can I order more than one basket?</h3>
              <p>
                Yes. You can select the quantity you need when
                creating your laundry order.
              </p>
            </article>

            <article>
              <h3>When do I pay?</h3>
              <p>
                You can pay for your order using M-Pesa through the
                payment flow provided after placing your order.
              </p>
            </article>

            <article>
              <h3>Are the prices fixed?</h3>
              <p>
                Package prices are managed by the laundry service and
                may be updated when necessary.
              </p>
            </article>

            <article>
              <h3>Can I track my order?</h3>
              <p>
                Yes. Your order progresses through different status
                stages and can be tracked from your account.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="prices-cta">
        <div className="prices-cta-container">
          <div>
            <span className="section-eyebrow">READY TO ORDER?</span>

            <h2>Choose your package and get started.</h2>

            <p>
              Create your account and schedule your first laundry
              pickup.
            </p>
          </div>

          <Link to="/register" className="btn btn-light">
            Get Started
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Prices;
