import { Link } from "react-router-dom";
import heroImg from "../assets/hero.png";
import "./Home.css";

function Home() {
  return (
    <main className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <span className="hero-eyebrow">
              CAMPUS LAUNDRY SERVICE
            </span>

            <h1>
              Fresh clothes.
              <br />
              <span>More time for you.</span>
            </h1>

            <p>
              Skip the laundry queue and get your clothes cleaned,
              handled, and returned with a simple campus-friendly
              laundry service.
            </p>

            <div className="hero-actions">
              <Link to="/register" className="btn btn-primary">
                Book a Laundry Service
              </Link>

              <Link to="/how-it-works" className="btn btn-secondary">
                How It Works
              </Link>
            </div>

            <div className="hero-trust">
              <div className="trust-item">
                <strong>Easy</strong>
                <span>Online ordering</span>
              </div>

              <div className="trust-item">
                <strong>Flexible</strong>
                <span>Pickup & drop-off</span>
              </div>

              <div className="trust-item">
                <strong>Secure</strong>
                <span>M-Pesa payments</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-card">
              <img
                src={heroImg}
                alt="Campus laundry service"
              />
            </div>

            <div className="hero-floating-card">
              <span className="floating-icon">✓</span>
              <div>
                <strong>Fresh & Ready</strong>
                <span>Your laundry is handled with care.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section services-section">
        <div className="section-heading">
          <span className="section-eyebrow">OUR SERVICES</span>
          <h2>Everything you need to stay fresh</h2>
          <p>
            Simple laundry services designed around the busy campus
            lifestyle.
          </p>
        </div>

        <div className="services-grid">
          <article className="service-card">
            <div className="service-icon">🧺</div>
            <h3>Wash & Fold</h3>
            <p>
              Get your clothes washed, dried, folded, and ready to
              wear.
            </p>
            <Link to="/services">Learn more →</Link>
          </article>

          <article className="service-card">
            <div className="service-icon">🚚</div>
            <h3>Pickup & Drop-off</h3>
            <p>
              Choose a convenient campus location and pickup time for
              your order.
            </p>
            <Link to="/services">Learn more →</Link>
          </article>

          <article className="service-card">
            <div className="service-icon">📍</div>
            <h3>Order Tracking</h3>
            <p>
              Follow your laundry from pickup through washing until it
              is ready.
            </p>
            <Link to="/track-order">Track an order →</Link>
          </article>
        </div>
      </section>

      {/* How it works */}
      <section className="section process-section">
        <div className="section-heading">
          <span className="section-eyebrow">HOW IT WORKS</span>
          <h2>Laundry without the hassle</h2>
          <p>
            Place an order in a few simple steps and let us handle the
            rest.
          </p>
        </div>

        <div className="process-grid">
          <div className="process-step">
            <span className="process-number">01</span>
            <h3>Choose your package</h3>
            <p>
              Select the laundry basket size that fits your needs.
            </p>
          </div>

          <div className="process-step">
            <span className="process-number">02</span>
            <h3>Choose pickup</h3>
            <p>
              Provide your campus location and preferred pickup time.
            </p>
          </div>

          <div className="process-step">
            <span className="process-number">03</span>
            <h3>Make payment</h3>
            <p>
              Pay securely using M-Pesa and receive payment
              confirmation.
            </p>
          </div>

          <div className="process-step">
            <span className="process-number">04</span>
            <h3>Get your laundry</h3>
            <p>
              Track your order and receive your clean clothes when
              ready.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="section pricing-section">
        <div className="section-heading">
          <span className="section-eyebrow">SIMPLE PRICING</span>
          <h2>Choose the basket that works for you</h2>
          <p>
            Straightforward packages with no complicated pricing.
          </p>
        </div>

        <div className="pricing-grid">
          <article className="price-card">
            <span>½ Basket</span>
            <strong>KSh 180</strong>
            <p>Perfect for a smaller laundry load.</p>
          </article>

          <article className="price-card featured">
            <span>¾ Basket</span>
            <strong>KSh 250</strong>
            <p>A balanced option for your weekly laundry.</p>
            <small>Popular choice</small>
          </article>

          <article className="price-card">
            <span>Full Basket</span>
            <strong>KSh 300</strong>
            <p>For a larger laundry load.</p>
          </article>
        </div>

        <div className="section-action">
          <Link to="/prices" className="btn btn-secondary">
            View All Prices
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-container">
          <div>
            <span className="section-eyebrow">READY WHEN YOU ARE</span>
            <h2>Spend less time doing laundry.</h2>
            <p>
              Create your account and place your first laundry order
              today.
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

export default Home;