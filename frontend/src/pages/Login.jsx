import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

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

    setStatus("loading");
    setError("");

    try {
      const csrfResponse = await fetch(
        "http://127.0.0.1:8000/api/accounts/csrf/",
        {
          credentials: "include",
        }
      );

      if (!csrfResponse.ok) {
        throw new Error("Unable to initialize secure login.");
      }

      const csrfData = await csrfResponse.json();

      const response = await fetch(
        "http://127.0.0.1:8000/api/accounts/login/",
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
        throw new Error(
          data.detail ||
            data.message ||
            "Invalid username or password."
        );
      }

      setStatus("success");

      navigate("/customer/dashboard");
    } catch (err) {
      setStatus("error");
      setError(
        err.message || "Something went wrong. Please try again."
      );
    }
  }

  return (
    <main className="login-page">
      <section className="login-section">
        <div className="login-container">
          <div className="login-card">
            <div className="login-header">
              <span className="login-eyebrow">WELCOME BACK</span>

              <h1>Sign in to your account</h1>

              <p>
                Manage your laundry orders, payments, pickups, and
                deliveries from one place.
              </p>
            </div>

            {status === "error" && (
              <div className="login-error" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="login-form">
              <label>
                Username
                <input
                  type="text"
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  placeholder="Enter your username"
                  autoComplete="username"
                  required
                />
              </label>

              <label>
                Password
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                />
              </label>

              <div className="login-form-options">
                <label className="remember-option">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>

                <Link to="/forgot-password">
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                className="login-submit"
                disabled={status === "loading"}
              >
                {status === "loading"
                  ? "Signing in..."
                  : "Sign In"}

                {status !== "loading" && <span>→</span>}
              </button>
            </form>

            <div className="login-divider">
              <span>OR</span>
            </div>

            <p className="login-register">
              Don't have an account?
              <Link to="/register"> Create one</Link>
            </p>
          </div>

          <div className="login-side">
            <span className="login-side-eyebrow">
              CAMPUS LAUNDRY
            </span>

            <h2>
              Clean clothes.
              <br />
              More time.
            </h2>

            <p>
              Place orders, choose pickup locations, make secure
              payments, and track your laundry from your account.
            </p>

            <div className="login-features">
              <div>
                <span>✓</span>
                <p>Easy online ordering</p>
              </div>

              <div>
                <span>✓</span>
                <p>M-Pesa payments</p>
              </div>

              <div>
                <span>✓</span>
                <p>Real-time order updates</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Login;
