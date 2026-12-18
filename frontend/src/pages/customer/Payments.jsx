import { Link } from "react-router-dom";
import "./Payments.css";

const payments = [
  {
    id: "PM-0009",
    order: "CL-0008",
    date: "Dec 18, 2026",
    amount: "KSh 250",
    method: "M-Pesa",
    status: "Completed",
    receipt: "ULIK46861S",
  },
  {
    id: "PM-0008",
    order: "CL-0007",
    date: "Dec 16, 2026",
    amount: "KSh 300",
    method: "M-Pesa",
    status: "Completed",
    receipt: "ULIK45217R",
  },
  {
    id: "PM-0007",
    order: "CL-0006",
    date: "Dec 13, 2026",
    amount: "KSh 180",
    method: "M-Pesa",
    status: "Completed",
    receipt: "ULIK43104P",
  },
  {
    id: "PM-0006",
    order: "CL-0005",
    date: "Dec 10, 2026",
    amount: "KSh 250",
    method: "M-Pesa",
    status: "Completed",
    receipt: "ULIK41682N",
  },
  {
    id: "PM-0005",
    order: "CL-0004",
    date: "Dec 7, 2026",
    amount: "KSh 360",
    method: "M-Pesa",
    status: "Completed",
    receipt: "ULIK39851K",
  },
];

function Payments() {
  return (
    <main className="customer-payments-page">
      <section className="customer-payments-section">
        <div className="customer-payments-container">
          <div className="customer-payments-header">
            <div>
              <Link
                to="/customer/dashboard"
                className="customer-payments-back"
              >
                ← Back to Dashboard
              </Link>

              <span className="customer-payments-eyebrow">
                CUSTOMER PORTAL
              </span>

              <h1>Payments</h1>

              <p>
                View your laundry payments and M-Pesa transaction
                receipts.
              </p>
            </div>

            <Link
              to="/customer/new-order"
              className="customer-payments-new-button"
            >
              + New Order
            </Link>
          </div>

          <div className="payment-summary">
            <div className="payment-summary-card">
              <span>Total Spent</span>
              <strong>KSh 1,340</strong>
              <small>Across completed orders</small>
            </div>

            <div className="payment-summary-card">
              <span>Completed Payments</span>
              <strong>5</strong>
              <small>Successfully processed</small>
            </div>

            <div className="payment-summary-card">
              <span>Payment Method</span>
              <strong>M-Pesa</strong>
              <small>Primary payment method</small>
            </div>
          </div>

          <section className="payments-card">
            <div className="payments-card-header">
              <div>
                <span className="payments-section-label">
                  TRANSACTION HISTORY
                </span>

                <h2>Recent payments</h2>
              </div>

              <select defaultValue="all" aria-label="Filter payments">
                <option value="all">All Payments</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
            </div>

            <div className="payments-table-wrapper">
              <div className="payments-table-head">
                <span>Payment</span>
                <span>Order</span>
                <span>Date</span>
                <span>Method</span>
                <span>Amount</span>
                <span>Status</span>
              </div>

              <div className="payments-list">
                {payments.map((payment) => (
                  <article
                    className="payment-row"
                    key={payment.id}
                  >
                    <div className="payment-reference">
                      <strong>{payment.id}</strong>

                      <span>
                        Receipt: {payment.receipt}
                      </span>
                    </div>

                    <Link to={`/customer/orders/${payment.order}`}>
                      #{payment.order}
                    </Link>

                    <span>{payment.date}</span>

                    <span className="payment-method">
                      <span className="mpesa-icon">M</span>
                      {payment.method}
                    </span>

                    <strong className="payment-amount">
                      {payment.amount}
                    </strong>

                    <span className="payment-status">
                      {payment.status}
                    </span>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="payment-info">
            <div className="payment-info-icon">KSh</div>

            <div>
              <strong>Secure M-Pesa payments</strong>

              <p>
                Payments are processed through M-Pesa. Once a
                payment is completed, your transaction receipt is
                automatically recorded against your order.
              </p>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

export default Payments;
