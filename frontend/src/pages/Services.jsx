import { Link } from "react-router-dom";
import "./Services.css";

function Services() {
  return (
    <main className="services-page">
      <section className="services-hero">
        <div className="services-container">
          <div className="services-hero-content">
            <span className="services-eyebrow">OUR SERVICES</span>

            <h1>
              Laundry made
              <br />
              <span>simple for campus life.</span>
            </h1>

            <p>
              From pickup to washing and delivery, Campus Laundry
              handles the work so you can focus on your studies,
              work, and everything else that matters.
            </p>

            <div className="services-hero-actions">
              <Link to="/register" className="btn btn-primary">
                Book a Laundry Service
              </Link>

              <Link to="/prices" className="btn btn-secondary">
                View Prices
              </Link>
            </div>
          </div>

          <div className="services-hero-card">
            <div className="services-hero-icon">🧺</div>
            <span>Campus-friendly service</span>
            <strong>Clean clothes. Less hassle.</strong>
            <p>
              Choose your package, schedule pickup, and let us take
              care of the rest.
            </p>
          </div>
        </div>
      </section>

      <section className="section services-list-section">
        <div className="section-heading">
          <span className="section-eyebrow">WHAT WE OFFER</span>
          <h2>Everything you need for your laundry</h2>
          <p>
            Convenient services designed to fit around your campus
            schedule.
          </p>
        </div>

        <div className="services-list-grid">
          <article className="service-detail-card">
            <div className="service-detail-icon">🧺</div>

            <div className="service-detail-content">
              <span className="service-detail-number">01</span>
              <h3>Wash & Fold</h3>

              <p>
                Give us your laundry and we will wash, dry, fold, and
                prepare it for collection or delivery.
              </p>

              <ul>
                <li>Professional washing</li>
                <li>Drying and folding</li>
                <li>Careful handling</li>
              </ul>
            </div>
          </article>

          <article className="service-detail-card">
            <div className="service-detail-icon">🚚</div>

            <div className="service-detail-content">
              <span className="service-detail-number">02</span>
              <h3>Pickup & Drop-off</h3>

              <p>
                Select a convenient campus location and pickup time
                when placing your order.
              </p>

              <ul>
                <li>Campus pickup locations</li>
                <li>Scheduled pickup times</li>
                <li>Drop-off after completion</li>
              </ul>
            </div>
          </article>

          <article className="service-detail-card">
            <div className="service-detail-icon">📍</div>

            <div className="service-detail-content">
              <span className="service-detail-number">03</span>
              <h3>Location-Based Pickup</h3>

              <p>
                Provide your campus location, hostel, room details,
                or GPS position to help us find you.
              </p>

              <ul>
                <li>Campus locations</li>
                <li>Hostel and room details</li>
                <li>GPS location support</li>
              </ul>
            </div>
          </article>

          <article className="service-detail-card">
            <div className="service-detail-icon">📱</div>

            <div className="service-detail-content">
              <span className="service-detail-number">04</span>
              <h3>Order Tracking</h3>

              <p>
                Follow your laundry as it moves through each stage
                from pickup to delivery.
              </p>

              <ul>
                <li>Order status updates</li>
                <li>Pickup confirmation</li>
                <li>Ready and delivery updates</li>
              </ul>
            </div>
          </article>

          <article className="service-detail-card">
            <div className="service-detail-icon">💳</div>

            <div className="service-detail-content">
              <span className="service-detail-number">05</span>
              <h3>M-Pesa Payments</h3>

              <p>
                Pay securely through M-Pesa and receive confirmation
                when your payment is completed.
              </p>

              <ul>
                <li>STK Push payments</li>
                <li>Automatic payment confirmation</li>
                <li>Payment records</li>
              </ul>
            </div>
          </article>

          <article className="service-detail-card">
            <div className="service-detail-icon">🔔</div>

            <div className="service-detail-content">
              <span className="service-detail-number">06</span>
              <h3>Order Notifications</h3>

              <p>
                Stay informed with notifications when your laundry
                changes status.
              </p>

              <ul>
                <li>Order accepted</li>
                <li>Laundry ready</li>
                <li>Delivery updates</li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className="services-process-section">
        <div className="services-container">
          <div className="services-process-content">
            <span className="section-eyebrow">HOW IT WORKS</span>

            <h2>
              Your laundry journey,
              <br />
              made easy.
            </h2>

            <p>
              Place your order online, choose where and when we should
              collect it, make your payment, and track the progress
              until your clean clothes are ready.
            </p>

            <Link to="/how-it-works" className="btn btn-primary">
              See How It Works
            </Link>
          </div>

          <div className="services-process-steps">
            <div className="services-process-step">
              <span>01</span>
              <div>
                <h3>Place your order</h3>
                <p>
                  Choose a laundry package and provide your pickup
                  details.
                </p>
              </div>
            </div>

            <div className="services-process-step">
              <span>02</span>
              <div>
                <h3>We collect your laundry</h3>
                <p>
                  Our service team collects your laundry from the
                  selected location.
                </p>
              </div>
            </div>

            <div className="services-process-step">
              <span>03</span>
              <div>
                <h3>We wash and prepare it</h3>
                <p>
                  Your laundry is washed, dried, folded, and prepared
                  for return.
                </p>
              </div>
            </div>

            <div className="services-process-step">
              <span>04</span>
              <div>
                <h3>Receive your laundry</h3>
                <p>
                  Get your clean laundry back and receive an order
                  completion notification.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services-cta">
        <div className="services-cta-container">
          <div>
            <span className="section-eyebrow">READY TO START?</span>

            <h2>Let us handle your laundry.</h2>

            <p>
              Create your account and place your first order in just
              a few steps.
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

export default Services;
