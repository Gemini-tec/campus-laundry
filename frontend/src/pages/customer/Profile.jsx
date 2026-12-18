import { useState } from "react";
import { Link } from "react-router-dom";
import "./Profile.css";

function Profile() {
  const [formData, setFormData] = useState({
    firstName: "John",
    lastName: "Kamadi",
    username: "johnkamadi",
    email: "john@example.com",
    phone: "0712345678",
    hostel: "Main Hostel",
    roomNumber: "A-204",
    address: "Main Campus",
  });

  const [saved, setSaved] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setSaved(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSaved(true);
  };

  return (
    <main className="customer-profile-page">
      <section className="customer-profile-section">
        <div className="customer-profile-container">
          <div className="customer-profile-header">
            <div>
              <Link
                to="/customer/dashboard"
                className="customer-profile-back"
              >
                ← Back to Dashboard
              </Link>

              <span className="customer-profile-eyebrow">
                CUSTOMER PORTAL
              </span>

              <h1>My Profile</h1>

              <p>
                Manage your personal information and laundry
                delivery details.
              </p>
            </div>

            <div className="profile-avatar">
              JK
            </div>
          </div>

          <div className="profile-layout">
            <aside className="profile-sidebar">
              <div className="profile-sidebar-card">
                <div className="profile-large-avatar">
                  JK
                </div>

                <h2>
                  {formData.firstName} {formData.lastName}
                </h2>

                <p>@{formData.username}</p>

                <span className="profile-status">
                  Active Customer
                </span>

                <div className="profile-sidebar-divider" />

                <Link to="/customer/orders">
                  My Orders
                </Link>

                <Link to="/customer/payments">
                  Payments
                </Link>

                <Link to="/customer/notifications">
                  Notifications
                </Link>

                <Link to="/customer/feedback">
                  Feedback
                </Link>
              </div>
            </aside>

            <section className="profile-form-card">
              <div className="profile-form-header">
                <div>
                  <span className="profile-section-label">
                    PERSONAL INFORMATION
                  </span>

                  <h2>Account details</h2>

                  <p>
                    Keep your information up to date so we can
                    serve you better.
                  </p>
                </div>
              </div>

              <form
                className="profile-form"
                onSubmit={handleSubmit}
              >
                <div className="profile-form-grid">
                  <div className="profile-field">
                    <label htmlFor="firstName">
                      First Name
                    </label>

                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      value={formData.firstName}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="profile-field">
                    <label htmlFor="lastName">
                      Last Name
                    </label>

                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      value={formData.lastName}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="profile-field">
                    <label htmlFor="username">
                      Username
                    </label>

                    <input
                      id="username"
                      name="username"
                      type="text"
                      value={formData.username}
                      disabled
                    />

                    <small>
                      Username cannot be changed here.
                    </small>
                  </div>

                  <div className="profile-field">
                    <label htmlFor="email">Email Address</label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="profile-field">
                    <label htmlFor="phone">
                      Phone Number
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="profile-field">
                    <label htmlFor="hostel">Hostel</label>

                    <input
                      id="hostel"
                      name="hostel"
                      type="text"
                      value={formData.hostel}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="profile-field">
                    <label htmlFor="roomNumber">
                      Room Number
                    </label>

                    <input
                      id="roomNumber"
                      name="roomNumber"
                      type="text"
                      value={formData.roomNumber}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="profile-field">
                    <label htmlFor="address">
                      Delivery Area
                    </label>

                    <input
                      id="address"
                      name="address"
                      type="text"
                      value={formData.address}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="profile-save-area">
                  {saved && (
                    <span className="profile-saved-message">
                      ✓ Profile changes saved
                    </span>
                  )}

                  <button
                    type="submit"
                    className="profile-save-button"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </section>
          </div>

          <section className="profile-security-card">
            <div className="profile-security-icon">
              🔒
            </div>

            <div className="profile-security-content">
              <span className="profile-section-label">
                ACCOUNT SECURITY
              </span>

              <h2>Password & security</h2>

              <p>
                Keep your account secure by using a strong,
                private password.
              </p>
            </div>

            <button
              type="button"
              className="profile-password-button"
            >
              Change Password
            </button>
          </section>
        </div>
      </section>
    </main>
  );
}

export default Profile;
