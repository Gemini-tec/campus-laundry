import { Link } from "react-router-dom";
import "./Orders.css";

const orders = [
  {
    id: "#CL-0128",
    customer: "John Kamadi",
    package: "¾ Basket",
    quantity: 1,
    amount: "KSh 250",
    pickup: "Main Gate",
    date: "19 Dec 2026, 10:30 AM",
    status: "Washing",
  },
  {
    id: "#CL-0127",
    customer: "Mary Wanjiku",
    package: "Full Basket",
    quantity: 1,
    amount: "KSh 300",
    pickup: "Hostel Area",
    date: "19 Dec 2026, 9:15 AM",
    status: "Ready",
  },
  {
    id: "#CL-0126",
    customer: "Brian Otieno",
    package: "½ Basket",
    quantity: 1,
    amount: "KSh 180",
    pickup: "Student Centre",
    date: "18 Dec 2026, 4:20 PM",
    status: "Picked Up",
  },
  {
    id: "#CL-0125",
    customer: "Faith Achieng",
    package: "¾ Basket",
    quantity: 1,
    amount: "KSh 250",
    pickup: "Library Area",
    date: "18 Dec 2026, 2:10 PM",
    status: "Delivered",
  },
  {
    id: "#CL-0124",
    customer: "Kevin Mwangi",
    package: "Full Basket",
    quantity: 2,
    amount: "KSh 600",
    pickup: "Main Gate",
    date: "18 Dec 2026, 11:45 AM",
    status: "Accepted",
  },
];

const statusClass = {
  Pending: "status-pending",
  Accepted: "status-accepted",
  "Picked Up": "status-picked",
  Washing: "status-washing",
  Ready: "status-ready",
  "Out for Delivery": "status-delivery",
  Delivered: "status-delivered",
  Rejected: "status-rejected",
  Cancelled: "status-cancelled",
};

function Orders() {
  return (
    <main className="admin-orders-page">
      <section className="admin-orders-header">
        <div>
          <span className="admin-eyebrow">ADMIN PORTAL</span>
          <h1>Orders</h1>
          <p>
            Manage customer laundry orders and monitor their progress through
            every stage.
          </p>
        </div>

        <Link to="/admin/dashboard" className="admin-secondary-button">
          Back to Dashboard
        </Link>
      </section>

      <section className="admin-order-summary">
        <article>
          <span>Total Orders</span>
          <strong>128</strong>
        </article>

        <article>
          <span>Pending</span>
          <strong>8</strong>
        </article>

        <article>
          <span>In Progress</span>
          <strong>24</strong>
        </article>

        <article>
          <span>Delivered</span>
          <strong>96</strong>
        </article>
      </section>

      <section className="admin-orders-panel">
        <div className="admin-orders-toolbar">
          <div>
            <h2>All Orders</h2>
            <p>Review and manage laundry orders.</p>
          </div>

          <div className="admin-order-filters">
            <input
              type="search"
              placeholder="Search orders..."
              aria-label="Search orders"
            />

            <select defaultValue="all" aria-label="Filter by status">
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="accepted">Accepted</option>
              <option value="picked_up">Picked Up</option>
              <option value="washing">Washing</option>
              <option value="ready">Ready</option>
              <option value="out_for_delivery">Out for Delivery</option>
              <option value="delivered">Delivered</option>
              <option value="rejected">Rejected</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="admin-orders-table-wrapper">
          <table className="admin-orders-list">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th>Package</th>
                <th>Qty</th>
                <th>Amount</th>
                <th>Pickup</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td className="order-id">{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{order.package}</td>
                  <td>{order.quantity}</td>
                  <td>{order.amount}</td>
                  <td>{order.pickup}</td>
                  <td>{order.date}</td>
                  <td>
                    <span
                      className={`admin-order-status ${
                        statusClass[order.status] || ""
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td>
                    <button type="button" className="admin-view-button">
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

export default Orders;
