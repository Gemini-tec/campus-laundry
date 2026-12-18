import { NavLink, Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          Campus<span>Laundry</span>
        </Link>

        <nav className="navbar-links" aria-label="Main navigation">
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/services">
            Services
          </NavLink>

          <NavLink to="/prices">
            Prices
          </NavLink>

          <NavLink to="/how-it-works">
            How It Works
          </NavLink>

          <NavLink to="/contact">
            Contact
          </NavLink>
        </nav>

        <div className="navbar-actions">
          <Link to="/login" className="navbar-login">
            Login
          </Link>

          <Link to="/register" className="navbar-register">
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
