import { Link } from "react-router-dom";
import "./Customers.css";

const customers = [
  {
    id: "CUS-0086",
    name: "John Kamadi",
    email: "john@example.com",
    phone: "0712 345 678",
    hostel: "Hostel A",
    orders: 12,
    spent: "KSh 3,240",
    status: "Active",
  },
  {
    id: "CUS-0085",
    name: "Mary Wanjiku",
    email: "mary@example.com",
    phone: "0723 456 789",
    hostel: "Hostel B",
    orders: 9,
    spent: "KSh 2,650",
    status: "Active",
  },
  {
    id: "CUS-0084",
    name: "Brian Otieno",
    email: "brian@example.com",
    phone: "0701 234 567",
    hostel: "Hostel C",
    orders: 7,
    spent: "KSh 1,980",
    status: "Active",
  },
  {
    id: "CUS-0083",
    name: "Faith Achieng",
    email: "faith@example.com",
    phone: "0798 123 456",
    hostel: "Hostel A",
    orders: 15,
    spent: "KSh 4,120",
    status: "Active",
  },
  {
    id: "CUS-0082",
    name: "Kevin Mwangi",
    email: "kevin@example.com",
    phone: "0745 678 901",
    hostel: "Hostel D",
    orders: 4,
    spent: "KSh 1,100",
    status: "Inactive",
  },
];

function Customers() {
  return (
    <main className="admin-customers-page">
      <section className="admin-customers-header">
        <div>
          <span className="admin-eyebrow">ADMIN PORTAL</span>
          <h1>Customers</h1>
          <p>
            View customer accounts, laundry activity, and spending history.
          </p>
        </div>

        <Link to="/admin/dashboard" className="admin-secondary-button">
          Back to Dashboard
        </Link>
      </section>

      <section className="admin-customer-summary">
        <article>
          <span>Total Customers</span>
          <strong>86</strong>
          <small>Registered accounts</small>
        </article>

        <article>
          <span>Active Customers</span>
          <strong>79</strong>
          <small>Currently active</small>
        </article>

        <article>
          <span>New This Month</span>
          <strong>8</strong>
          <small>New registrations</small>
        </article>

        <article>
          <span>Average Orders</span>
          <strong>8.4</strong>
          <small>Orders per customer</small>
        </article>
      </section>

      <section className="admin-customers-panel">
        <div className="admin-customers-toolbar">
          <div>
            <h2>Customer Directory</h2>
            <p>Search and review registered customers.</p>
          </div>

          <div className="admin-customer-filters">
            <input
              type="search"
              placeholder="Search customers..."
              aria-label="Search customers"
            />

            <select defaultValue="all" aria-label="Filter customers">
              <option value="all">All Customers</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="admin-customers-table-wrapper">
          <table className="admin-customers-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Contact</th>
                <th>Hostel</th>
                <th>Orders</th>
                <th>Total Spent</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {customers.map((customer) => (
                <tr key={customer.id}>
                  <td>
                    <div className="customer-identity">
                      <div className="customer-avatar">
                        {customer.name.charAt(0)}
                      </div>

                      <div>
                        <strong>{customer.name}</strong>
                        <span>{customer.id}</span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="customer-contact">
                      <span>{customer.email}</span>
                      <span>{customer.phone}</span>
                    </div>
                  </td>

                  <td>{customer.hostel}</td>
                  <td>{customer.orders}</td>
                  <td>{customer.spent}</td>

                  <td>
                    <span
                      className={`customer-status ${
                        customer.status === "Active"
                          ? "customer-active"
                          : "customer-inactive"
                      }`}
                    >
                      {customer.status}
                    </span>
                  </td>

                  <td>
                    <button type="button" className="customer-view-button">
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default Customers;
