import { useState } from "react";
import "./Contact.css";

const initialForm = {
  full_name: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
};

function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    setStatus("success");
    setForm(initialForm);
  }

  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-container">
          <span className="contact-eyebrow">CONTACT US</span>

          <h1>
            We're here to
            <br />
            <span>help.</span>
          </h1>

          <p>
            Have a question about our laundry services, an existing
            order, pickup, payment, or anything else? Send us a
            message and we'll get back to you.
          </p>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-container contact-grid">
          <div className="contact-info">
            <span className="section-eyebrow">GET IN TOUCH</span>

            <h2>Let's talk about your laundry.</h2>

            <p>
              Whether you are placing your first order or need help
              with an existing one, our team is ready to assist.
            </p>

            <div className="contact-info-list">
              <article className="contact-info-item">
                <div className="contact-info-icon">📍</div>

                <div>
                  <h3>Campus service</h3>
                  <p>
                    We provide laundry pickup and drop-off around the
                    campus community.
                  </p>
                </div>
              </article>

              <article className="contact-info-item">
                <div className="contact-info-icon">📱</div>

                <div>
                  <h3>Phone</h3>
                  <p>
                    Contact our laundry team for order assistance and
                    service enquiries.
                  </p>
                </div>
              </article>

              <article className="contact-info-item">
                <div className="contact-info-icon">✉️</div>

                <div>
                  <h3>Email</h3>
                  <p>
                    Send us your question and we'll get back to you
                    as soon as possible.
                  </p>
                </div>
              </article>

              <article className="contact-info-item">
                <div className="contact-info-icon">🕐</div>

                <div>
                  <h3>Service hours</h3>
                  <p>
                    Pickup and delivery times depend on the schedule
                    selected when placing your order.
                  </p>
                </div>
              </article>
            </div>
          </div>

          <div className="contact-form-card">
            <div className="contact-form-header">
              <span>MESSAGE US</span>

              <h2>How can we help?</h2>

              <p>
                Fill in the form below and we'll receive your message.
              </p>
            </div>

            {status === "success" && (
              <div className="contact-success" role="status">
                <span>✓</span>

                <div>
                  <strong>Message received</strong>
                  <p>
                    Thanks for contacting us. We'll get back to you
                    soon.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form">
              <div className="contact-form-row">
                <label>
                  Full name
                  <input
                    type="text"
                    name="full_name"
                    value={form.full_name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                  />
                </label>

                <label>
                  Phone number
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="07XX XXX XXX"
                  />
                </label>
              </div>

              <label>
                Email address
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                />
              </label>

              <label>
                Subject
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What can we help you with?"
                  required
                />
              </label>

              <label>
                Message
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows="6"
                  required
                />
              </label>

              <button type="submit" className="contact-submit">
                Send Message
                <span>→</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="contact-bottom">
        <div className="contact-bottom-container">
          <div>
            <span className="section-eyebrow">NEED LAUNDRY?</span>

            <h2>Skip the queue and place an order online.</h2>

            <p>
              Choose your package, pickup location, and preferred
              time from your account.
            </p>
          </div>

          <a href="/register" className="contact-bottom-button">
            Get Started
          </a>
        </div>
      </section>
    </main>
  );
}

export default Contact;
