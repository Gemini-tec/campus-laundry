import { Link } from "react-router-dom";
import "./Feedback.css";

const feedback = [
  {
    id: 1,
    customer: "John Kamadi",
    order: "#CL-0128",
    rating: 5,
    comment:
      "The laundry was clean and neatly folded. Pickup and delivery were also on time.",
    date: "19 Dec 2026",
    status: "Published",
  },
  {
    id: 2,
    customer: "Mary Wanjiku",
    order: "#CL-0127",
    rating: 4,
    comment:
      "Good service overall. The clothes were properly cleaned and ready as expected.",
    date: "18 Dec 2026",
    status: "Published",
  },
  {
    id: 3,
    customer: "Brian Otieno",
    order: "#CL-0126",
    rating: 5,
    comment:
      "Very convenient service. The pickup process was simple and communication was clear.",
    date: "18 Dec 2026",
    status: "Published",
  },
  {
    id: 4,
    customer: "Faith Achieng",
    order: "#CL-0125",
    rating: 3,
    comment:
      "The washing quality was okay, but I would prefer a more accurate pickup time.",
    date: "17 Dec 2026",
    status: "Published",
  },
  {
    id: 5,
    customer: "Kevin Mwangi",
    order: "#CL-0124",
    rating: 5,
    comment:
      "Excellent experience. I will definitely use the service again.",
    date: "16 Dec 2026",
    status: "Published",
  },
];

function renderStars(rating) {
  return "★".repeat(rating) + "☆".repeat(5 - rating);
}

function Feedback() {
  return (
    <main className="admin-feedback-page">
      <section className="admin-feedback-header">
        <div>
          <span className="admin-eyebrow">ADMIN PORTAL</span>
          <h1>Customer Feedback</h1>
          <p>
            Review customer ratings, comments, and overall satisfaction with
            the laundry service.
          </p>
        </div>

        <Link to="/admin/dashboard" className="admin-secondary-button">
          Back to Dashboard
        </Link>
      </section>

      <section className="admin-feedback-summary">
        <article>
          <span>Total Reviews</span>
          <strong>42</strong>
          <small>Customer submissions</small>
        </article>

        <article>
          <span>Average Rating</span>
          <strong>4.6 / 5</strong>
          <small>Overall satisfaction</small>
        </article>

        <article>
          <span>5-Star Reviews</span>
          <strong>28</strong>
          <small>Highly rated orders</small>
        </article>

        <article>
          <span>Needs Attention</span>
          <strong>3</strong>
          <small>Ratings below 3 stars</small>
        </article>
      </section>

      <section className="admin-feedback-panel">
        <div className="admin-feedback-toolbar">
          <div>
            <h2>Recent Reviews</h2>
            <p>Customer feedback from completed laundry orders.</p>
          </div>

          <div className="admin-feedback-filters">
            <input
              type="search"
              placeholder="Search feedback..."
              aria-label="Search feedback"
            />

            <select defaultValue="all" aria-label="Filter feedback">
              <option value="all">All Ratings</option>
              <option value="5">5 Stars</option>
              <option value="4">4 Stars</option>
              <option value="3">3 Stars</option>
              <option value="2">2 Stars</option>
              <option value="1">1 Star</option>
            </select>
          </div>
        </div>

        <div className="admin-feedback-list">
          {feedback.map((item) => (
            <article className="admin-feedback-card" key={item.id}>
              <div className="feedback-avatar">
                {item.customer.charAt(0)}
              </div>

              <div className="feedback-content">
                <div className="feedback-top">
                  <div>
                    <strong>{item.customer}</strong>
                    <span>{item.order}</span>
                  </div>

                  <time>{item.date}</time>
                </div>

                <div className="feedback-rating">
                  <span>{renderStars(item.rating)}</span>
                  <strong>{item.rating}.0</strong>
                </div>

                <p>{item.comment}</p>

                <div className="feedback-bottom">
                  <span className="feedback-status">{item.status}</span>
                  <button type="button">View Order →</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="admin-feedback-info">
        <div className="feedback-info-icon">✓</div>

        <div>
          <strong>Feedback policy</strong>
          <p>
            Customers can submit one rating and comment for each delivered
            order. Feedback will be connected to real Django records during
            backend integration.
          </p>
        </div>

        <Link to="/admin/orders">View Orders →</Link>
      </section>
    </main>
  );
}

export default Feedback;
