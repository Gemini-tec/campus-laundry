import { Link } from "react-router-dom";
import "./Payments.css";

const payments = [
  {
    id: "PAY-0091",
    order: "#CL-0128",
    customer: "John Kamadi",
    method: "M-Pesa",
    receipt: "ULIK46861S",
    amount: "KSh 250",
    date: "19 Dec 2026, 10:42 AM",
    status: "Completed",
  },
  {
    id: "PAY-0090",
    order: "#CL-0127",
    customer: "Mary Wanjiku",
    method: "M-Pesa",
    receipt: "QHJK83LM21",
    amount: "KSh 300",
    date: "19 Dec 2026, 9:22 AM",
    status: "Completed",
  },
  {
    id: "PAY-0089",
    order: "#CL-0126",
    customer: "Brian Otieno",
    method: "M-Pesa",
    receipt: "Pending",
    amount: "KSh 180",
    date: "18 Dec 2026, 4:25 PM",
    status: "Pending",
  },
  {
    id: "PAY-0088",
    order: "#CL-0125",
    customer: "Faith Achieng",
    method: "M-Pesa",
    receipt: "RJK73PLQ92",
    amount: "KSh 250",
    date: "18 Dec 2026, 2:18 PM",
    status: "Completed",
  },
  {
    id: "PAY-0087",
    order: "#CL-0124",
    customer: "Kevin Mwangi",
    method: "M-Pesa",
    receipt: "Failed",
    amount: "KSh 600",
    date: "18 Dec 2026, 11:50 AM",
    status: "Failed",
  },
];

const statusClass = {
  Completed: "payment-completed",
  Pending: "payment-pending",
  Failed: "payment-failed",
};

function Payments() {
  return (
    <main className="admin-payments-page">
      <section className="admin-payments-header">
        <div>
          <span className="admin-eyebrow">ADMIN PORTAL</span>
          <h1>Payments</h1>
          <p>
            Monitor M-Pesa transactions, payment status, receipts, and
            outstanding payments.
          </p>
        </div>

        <Link to="/admin/dashboard" className="admin-secondary-button">
          Back to Dashboard
        </Link>
      </section>

      <section className="admin-payment-summary">
        <article>
          <span>Total Revenue</span>
          <strong>KSh 38,450</strong>
          <small>All completed payments</small>
        </article>

        <article>
          <span>Completed</span>
          <strong>118</strong>
          <small>Successful transactions</small>
        </article>

        <article>
          <span>Pending</span>
          <strong>7</strong>
          <small>Awaiting confirmation</small>
        </article>

        <article>
          <span>Failed</span>
          <strong>3</strong>
          <small>Unsuccessful payments</small>
        </article>
      </section>

      <section className="admin-payments-panel">
        <div className="admin-payments-toolbar">
          <div>
            <h2>Payment Transactions</h2>
            <p>Review recent customer payment activity.</p>
          </div>

          <div className="admin-payment-filters">
            <input
              type="search"
              placeholder="Search payments..."
              aria-label="Search payments"
            />

            <select defaultValue="all" aria-label="Filter payments">
              <option value="all">All Statuses</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>

        <div className="admin-payments-table-wrapper">
          <table className="admin-payments-table">
            <thead>
              <tr>
                <th>Payment</th>
                <th>Order</th>
                <th>Customer</th>
                <th>Method</th>
                <th>Receipt</th>
                <th>Amount</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {payments.map((payment) => (
                <tr key={payment.id}>
                  <td className="payment-id">{payment.id}</td>
                  <td>{payment.order}</td>
                  <td>{payment.customer}</td>
                  <td>
                    <span className="payment-method">
                      <span className="mpesa-dot"></span>
                      {payment.method}
                    </span>
                  </td>
                  <td className="payment-receipt">{payment.receipt}</td>
                  <td className="payment-amount">{payment.amount}</td>
                  <td>{payment.date}</td>
                  <td>
                    <span
                      className={`payment-status ${
                        statusClass[payment.status] || ""
                      }`}
                    >
                      {payment.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="admin-payment-info">
        <div className="payment-info-icon">✓</div>

        <div>
          <strong>M-Pesa integration</strong>
          <p>
            Completed transactions will automatically receive their M-Pesa
            receipt number through the Daraja callback.
          </p>
        </div>

        <Link to="/admin/orders">View Orders →</Link>
      </section>
    </main>
  );
}

export default Payments;
