import { Link } from "react-router-dom";
import "./Packages.css";

const packages = [
  {
    id: 1,
    name: "½ Basket",
    price: "180",
    description: "Perfect for a smaller laundry load.",
    status: "Active",
    orders: 42,
  },
  {
    id: 2,
    name: "¾ Basket",
    price: "250",
    description: "A balanced option for your weekly laundry.",
    status: "Active",
    orders: 58,
  },
  {
    id: 3,
    name: "Full Basket",
    price: "300",
    description: "Ideal for a larger laundry load.",
    status: "Active",
    orders: 28,
  },
];

function Packages() {
  return (
    <main className="admin-packages-page">
      <section className="admin-packages-header">
        <div>
          <span className="admin-eyebrow">ADMIN PORTAL</span>
          <h1>Laundry Packages</h1>
          <p>
            Manage laundry package sizes, prices, descriptions, and
            availability.
          </p>
        </div>

        <Link to="/admin/dashboard" className="admin-secondary-button">
          Back to Dashboard
        </Link>
      </section>

      <section className="admin-package-summary">
        <article>
          <span>Total Packages</span>
          <strong>3</strong>
          <small>Configured packages</small>
        </article>

        <article>
          <span>Active Packages</span>
          <strong>3</strong>
          <small>Currently available</small>
        </article>

        <article>
          <span>Most Popular</span>
          <strong>¾ Basket</strong>
          <small>58 orders</small>
        </article>

        <article>
          <span>Price Range</span>
          <strong>KSh 180–300</strong>
          <small>Current package pricing</small>
        </article>
      </section>

      <section className="admin-packages-panel">
        <div className="admin-packages-toolbar">
          <div>
            <h2>Available Packages</h2>
            <p>These packages are displayed to customers when placing orders.</p>
          </div>

          <button type="button" className="admin-primary-button">
            + Add Package
          </button>
        </div>

        <div className="admin-package-grid">
          {packages.map((pkg) => (
            <article className="admin-package-card" key={pkg.id}>
              <div className="admin-package-card-top">
                <span className="admin-package-badge">PACKAGE</span>

                <span className="admin-package-status">
                  {pkg.status}
                </span>
              </div>

              <div className="admin-package-icon">
                {pkg.name === "½ Basket" && "½"}
                {pkg.name === "¾ Basket" && "¾"}
                {pkg.name === "Full Basket" && "F"}
              </div>

              <h3>{pkg.name}</h3>

              <div className="admin-package-price">
                <span>KSh</span>
                {pkg.price}
              </div>

              <p>{pkg.description}</p>

              <div className="admin-package-meta">
                <span>Orders</span>
                <strong>{pkg.orders}</strong>
              </div>

              <div className="admin-package-actions">
                <button type="button" className="admin-package-edit">
                  Edit Package
                </button>

                <button type="button" className="admin-package-toggle">
                  Disable
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="admin-package-info">
        <div className="package-info-icon">i</div>

        <div>
          <strong>Pricing management</strong>
          <p>
            Package prices should remain consistent with the backend
            <code> LaundryPackage </code>
            records used when customers create orders.
          </p>
        </div>
      </section>
    </main>
  );
}

export default Packages;
