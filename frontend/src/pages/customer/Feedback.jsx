import { Link } from "react-router-dom";
import { useState } from "react";
import "./Feedback.css";

const completedOrders = [
  {
    id: "CL-0007",
    package: "Full Basket",
    date: "Dec 16, 2026",
    rating: 5,
    comment: "Excellent service. My clothes were clean and neatly folded.",
  },
  {
    id: "CL-0006",
    package: "½ Basket",
    date: "Dec 13, 2026",
    rating: 4,
    comment: "Good service and convenient pickup.",
  },
  {
    id: "CL-0005",
    package: "¾ Basket",
    date: "Dec 10, 2026",
    rating: 5,
    comment: "Very fast and reliable.",
  },
];

function Feedback() {
  const [selectedRating, setSelectedRating] = useState(0);
  const [comment, setComment] = useState("");
  const [selectedOrder, setSelectedOrder] = useState("CL-0008");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!selectedRating) {
      return;
    }

    setSubmitted(true);
  };

  return (
    <main className="customer-feedback-page">
      <section className="customer-feedback-section">
        <div className="customer-feedback-container">
          <div className="customer-feedback-header">
            <div>
              <Link
                to="/customer/dashboard"
                className="customer-feedback-back"
              >
                ← Back to Dashboard
              </Link>

              <span className="customer-feedback-eyebrow">
                CUSTOMER PORTAL
              </span>

              <h1>Feedback</h1>

              <p>
                Tell us about your laundry experience and help us
                improve our service.
              </p>
            </div>

            <Link
              to="/customer/orders"
              className="customer-feedback-orders-button"
            >
              View My Orders
            </Link>
          </div>

          <div className="feedback-layout">
            <section className="feedback-form-card">
              <div className="feedback-card-header">
                <span className="feedback-section-label">
                  SHARE YOUR EXPERIENCE
                </span>

                <h2>How was your laundry service?</h2>

                <p>
                  Feedback is available for completed laundry
                  orders.
                </p>
              </div>

              {submitted ? (
                <div className="feedback-success">
                  <div className="feedback-success-icon">✓</div>

                  <h3>Thank you for your feedback!</h3>

                  <p>
                    Your feedback has been recorded successfully.
                    We appreciate you helping us improve Campus
                    Laundry.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setSelectedRating(0);
                      setComment("");
                    }}
                  >
                    Leave Another Feedback
                  </button>
                </div>
              ) : (
                <form
                  className="feedback-form"
                  onSubmit={handleSubmit}
                >
                  <label htmlFor="feedback-order">
                    Select Order
                  </label>

                  <select
                    id="feedback-order"
                    value={selectedOrder}
                    onChange={(event) =>
                      setSelectedOrder(event.target.value)
                    }
                  >
                    <option value="CL-0008">
                      #CL-0008 — ¾ Basket
                    </option>

                    {completedOrders.map((order) => (
                      <option key={order.id} value={order.id}>
                        #{order.id} — {order.package}
                      </option>
                    ))}
                  </select>

                  <div className="rating-field">
                    <label>Rate Your Experience</label>

                    <div
                      className="rating-stars"
                      aria-label="Select a rating from one to five stars"
                    >
                      {[1, 2, 3, 4, 5].map((rating) => (
                        <button
                          key={rating}
                          type="button"
                          className={
                            rating <= selectedRating
                              ? "star selected"
                              : "star"
                          }
                          onClick={() =>
                            setSelectedRating(rating)
                          }
                          aria-label={`${rating} star${
                            rating > 1 ? "s" : ""
                          }`}
                        >
                          ★
                        </button>
                      ))}
                    </div>

                    <span className="rating-description">
                      {selectedRating === 0 &&
                        "Select a rating"}
                      {selectedRating === 1 && "Poor"}
                      {selectedRating === 2 && "Needs improvement"}
                      {selectedRating === 3 && "Good"}
                      {selectedRating === 4 && "Very good"}
                      {selectedRating === 5 && "Excellent"}
                    </span>
                  </div>

                  <label htmlFor="feedback-comment">
                    Your Comments
                  </label>

                  <textarea
                    id="feedback-comment"
                    value={comment}
                    onChange={(event) =>
                      setComment(event.target.value)
                    }
                    placeholder="Tell us what you liked or what we could improve..."
                    rows="6"
                    maxLength="500"
                  />

                  <div className="feedback-character-count">
                    {comment.length}/500
                  </div>

                  <button
                    type="submit"
                    className="feedback-submit-button"
                    disabled={!selectedRating}
                  >
                    Submit Feedback
                  </button>
                </form>
              )}
            </section>

            <aside className="feedback-side">
              <div className="feedback-side-card">
                <span className="feedback-section-label">
                  YOUR FEEDBACK
                </span>

                <h2>Recent reviews</h2>

                <div className="feedback-rating-summary">
                  <strong>4.7</strong>

                  <div>
                    <div className="summary-stars">
                      ★★★★★
                    </div>

                    <span>Average rating</span>
                  </div>
                </div>

                <div className="feedback-divider" />

                {completedOrders.map((order) => (
                  <div
                    className="previous-feedback"
                    key={order.id}
                  >
                    <div className="previous-feedback-top">
                      <strong>#{order.id}</strong>

                      <span>
                        {"★".repeat(order.rating)}
                      </span>
                    </div>

                    <p>{order.comment}</p>

                    <small>{order.date}</small>
                  </div>
                ))}
              </div>

              <div className="feedback-help-card">
                <div className="feedback-help-icon">?</div>

                <div>
                  <strong>Need help instead?</strong>

                  <p>
                    If something went wrong with your order,
                    contact our support team directly.
                  </p>

                  <Link to="/contact">Contact Support →</Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Feedback;
