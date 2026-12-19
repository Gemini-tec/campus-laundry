import { Link } from "react-router-dom";
import { useState } from "react";
import "./Settings.css";

function Settings() {
  const [saved, setSaved] = useState(false);

  const handleSave = (event) => {
    event.preventDefault();
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 3000);
  };

  return (
    <main className="admin-settings-page">
      <section className="admin-settings-header">
        <div>
          <span className="admin-eyebrow">ADMIN PORTAL</span>
          <h1>Settings</h1>
          <p>
            Manage laundry service information, operating preferences,
            notifications, and administrator settings.
          </p>
        </div>

        <Link to="/admin/dashboard" className="admin-secondary-button">
          Back to Dashboard
        </Link>
      </section>

      <form onSubmit={handleSave}>
        <section className="admin-settings-grid">
          <article className="admin-settings-card">
            <div className="settings-card-header">
              <div className="settings-card-icon">⚙</div>

              <div>
                <h2>Business Information</h2>
                <p>Basic information displayed across the service.</p>
              </div>
            </div>

            <div className="settings-form-grid">
              <label>
                <span>Business Name</span>
                <input
                  type="text"
                  defaultValue="Campus Laundry"
                />
              </label>

              <label>
                <span>Phone Number</span>
                <input
                  type="tel"
                  defaultValue="+254 700 000 000"
                />
              </label>

              <label>
                <span>Email Address</span>
                <input
                  type="email"
                  defaultValue="info@campuslaundry.com"
                />
              </label>

              <label>
                <span>Operating Location</span>
                <input
                  type="text"
                  defaultValue="Campus Main Area"
                />
              </label>

              <label className="settings-full-width">
                <span>Business Description</span>
                <textarea
                  rows="4"
                  defaultValue="Reliable campus laundry pickup, washing, and delivery services."
                ></textarea>
              </label>
            </div>
          </article>

          <article className="admin-settings-card">
            <div className="settings-card-header">
              <div className="settings-card-icon">◷</div>

              <div>
                <h2>Service Hours</h2>
                <p>Configure when customers can request laundry services.</p>
              </div>
            </div>

            <div className="settings-hours">
              <div className="settings-day">
                <strong>Monday – Friday</strong>

                <div>
                  <input type="time" defaultValue="08:00" />
                  <span>to</span>
                  <input type="time" defaultValue="18:00" />
                </div>
              </div>

              <div className="settings-day">
                <strong>Saturday</strong>

                <div>
                  <input type="time" defaultValue="09:00" />
                  <span>to</span>
                  <input type="time" defaultValue="16:00" />
                </div>
              </div>

              <div className="settings-day">
                <strong>Sunday</strong>

                <div className="settings-closed">
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </article>

          <article className="admin-settings-card">
            <div className="settings-card-header">
              <div className="settings-card-icon">⌁</div>

              <div>
                <h2>Notifications</h2>
                <p>Control administrative notification preferences.</p>
              </div>
            </div>

            <div className="settings-toggle-list">
              <label className="settings-toggle">
                <div>
                  <strong>New Order Alerts</strong>
                  <span>Notify administrators when a new order is placed.</span>
                </div>

                <input type="checkbox" defaultChecked />
                <span className="toggle-slider"></span>
              </label>

              <label className="settings-toggle">
                <div>
                  <strong>Payment Alerts</strong>
                  <span>Notify administrators when payments are completed.</span>
                </div>

                <input type="checkbox" defaultChecked />
                <span className="toggle-slider"></span>
              </label>

              <label className="settings-toggle">
                <div>
                  <strong>Customer Feedback Alerts</strong>
                  <span>Receive alerts when customers submit feedback.</span>
                </div>

                <input type="checkbox" defaultChecked />
                <span className="toggle-slider"></span>
              </label>
            </div>
          </article>

          <article className="admin-settings-card">
            <div className="settings-card-header">
              <div className="settings-card-icon">♧</div>

              <div>
                <h2>Order Settings</h2>
                <p>Configure general order handling preferences.</p>
              </div>
            </div>

            <div className="settings-form-grid">
              <label>
                <span>Default Pickup Lead Time</span>

                <select defaultValue="2">
                  <option value="1">1 hour</option>
                  <option value="2">2 hours</option>
                  <option value="4">4 hours</option>
                  <option value="6">6 hours</option>
                </select>
              </label>

              <label>
                <span>Maximum Daily Orders</span>

                <input
                  type="number"
                  min="1"
                  defaultValue="50"
                />
              </label>

              <label className="settings-full-width">
                <span>Default Customer Note</span>

                <textarea
                  rows="3"
                  defaultValue="Please ensure your laundry is securely packed before pickup."
                ></textarea>
              </label>
            </div>
          </article>

          <article className="admin-settings-card settings-security-card">
            <div className="settings-card-header">
              <div className="settings-card-icon">◆</div>

              <div>
                <h2>Administrator Security</h2>
                <p>Manage administrator account security.</p>
              </div>
            </div>

            <div className="security-details">
              <div>
                <span>Administrator</span>
                <strong>System Administrator</strong>
              </div>

              <div>
                <span>Access Level</span>
                <strong>Staff / Administrator</strong>
              </div>

              <button type="button" className="settings-security-button">
                Change Password
              </button>
            </div>
          </article>
        </section>

        <section className="admin-settings-actions">
          {saved && (
            <span className="settings-success">
              ✓ Settings saved successfully
            </span>
          )}

          <button type="submit" className="admin-primary-button">
            Save Changes
          </button>
        </section>
      </form>
    </main>
  );
}

export default Settings;
