import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

const initialForm = {
  username: "",
  password: "",
  password_confirm: "",
  first_name: "",
  last_name: "",
  email: "",
  phone_number: "",
  hostel: "",
  room_number: "",
};

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");

    if (form.password !== form.password_confirm) {
      setStatus("error");
      setError("Passwords do not match.");
      return;
    }

    setStatus("loading");

    try {
      const csrfResponse = await fetch(
        "http://127.0.0.1:8000/api/accounts/csrf/",
        {
          credentials: "include",
        }
      );

      if (!csrfResponse.ok) {
        throw new Error("Unable to initialize secure registration.");
      }

      const csrfData = await csrfResponse.json();

      const response = await fetch(
        "http://127.0.0.1:8000/api/accounts/register/",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": csrfData.csrfToken,
          },
          body: JSON.stringify(form),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        if (typeof data === "object" && data !== null) {
          const messages = Object.entries(data)
            .flatMap(([field, value]) => {
              const values = Array.isArray(value) ? value : [value];

              return values.map(
                (message) => `${field}: ${message}`
              );
            })
            .join(" ");

          throw new Error(
            messages || "Registration failed. Please check your details."
          );
        }

        throw new Error("Registration failed. Please try again.");
      }

      setStatus("success");

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (err) {
      setStatus("error");
      setError(
        err.message || "Something went wrong. Please try again."
      );
    }
  }

  return (
    <main className="register-page">
      <section className="register-section">
        <div className="register-container">
          <div className="register-side">
            <span className="register-side-eyebrow">
              JOIN CAMPUS LAUNDRY
            </span>

            <h1>
              More time for
              <br />
              what matters.
            </h1>

            <p>
              Create your account and manage your laundry without
              having to worry about queues or keeping track of
              everything manually.
            </p>

            <div className="register-benefits">
              <div>
                <span>✓</span>
                <p>Book laundry pickups online</p>
              </div>

              <div>
                <span>✓</span>
                <p>Pay securely with M-Pesa</p>
              </div>

              <div>
                <span>✓</span>
                <p>Track your order status</p>
              </div>

              <div>
                <span>✓</span>
                <p>Receive important notifications</p>
              </div>
            </div>
          </div>

          <div className="register-card">
            <div className="register-header">
              <span className="register-eyebrow">CREATE ACCOUNT</span>

              <h2>Get started</h2>

              <p>
                Create your Campus Laundry customer account.
              </p>
            </div>

            {status === "error" && (
              <div className="register-error" role="alert">
                {error}
              </div>
            )}

            {status === "success" && (
              <div className="register-success" role="status">
                <span>✓</span>

                <div>
                  <strong>Account created successfully</strong>
                  <p>Redirecting you to the login page...</p>
                </div>
              </div>
            )}

            <form
              onSubmit={handleSubmit}
              className="register-form"
            >
              <div className="register-form-row">
                <label>
                  First name
                  <input
                    type="text"
                    name="first_name"
                    value={form.first_name}
                    onChange={handleChange}
                    placeholder="John"
                    autoComplete="given-name"
                    required
                  />
                </label>

                <label>
                  Last name
                  <input
                    type="text"
                    name="last_name"
                    value={form.last_name}
                    onChange={handleChange}
                    placeholder="Kamadi"
                    autoComplete="family-name"
                    required
                  />
                </label>
              </div>

              <div className="register-form-row">
                <label>
                  Username
                  <input
                    type="text"
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    placeholder="Choose a username"
                    autoComplete="username"
                    required
                  />
                </label>

                <label>
                  Phone number
                  <input
                    type="tel"
                    name="phone_number"
                    value={form.phone_number}
                    onChange={handleChange}
                    placeholder="07XX XXX XXX"
                    autoComplete="tel"
                    required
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
                  autoComplete="email"
                  required
                />
              </label>

              <div className="register-form-row">
                <label>
                  Hostel
                  <input
                    type="text"
                    name="hostel"
                    value={form.hostel}
                    onChange={handleChange}
                    placeholder="e.g. Hall 1"
                  />
                </label>

                <label>
                  Room number
                  <input
                    type="text"
                    name="room_number"
                    value={form.room_number}
                    onChange={handleChange}
                    placeholder="e.g. A12"
                  />
                </label>
              </div>

              <div className="register-form-row">
                <label>
                  Password
                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    autoComplete="new-password"
                    required
                  />
                </label>

                <label>
                  Confirm password
                  <input
                    type="password"
                    name="password_confirm"
                    value={form.password_confirm}
                    onChange={handleChange}
                    placeholder="Repeat your password"
                    autoComplete="new-password"
                    required
                  />
                </label>
              </div>

              <button
                type="submit"
                className="register-submit"
                disabled={status === "loading" || status === "success"}
              >
                {status === "loading"
                  ? "Creating account..."
                  : "Create Account"}

                {status !== "loading" && <span>→</span>}
              </button>
            </form>

            <p className="register-login">
              Already have an account?
              <Link to="/login"> Sign in</Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Register;
