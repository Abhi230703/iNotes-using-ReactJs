import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
  let navigate = useNavigate();
  let location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
      <div className="container-fluid">
        {/* Brand */}
        <Link className="navbar-brand" to="/">
          iNotes
        </Link>

        {/* Hamburger */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="true"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>

    
        </button>

        {/* Collapsible Menu */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          {/* Left side links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link
                className={`nav-link ${
                  location.pathname === "/" ? "active" : ""
                }`}
                aria-current="page"
                to="/"
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${
                  location.pathname === "/about" ? "active" : ""
                }`}
                to="/about"
              >
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className={`nav-link ${
                  location.pathname === "/Contact" ? "active" : ""
                }`}
                to="/Contact"
              >
                Contact
              </Link>
            </li>
          </ul>




          {/* Right side auth buttons */}
          {!localStorage.getItem("token") ? (
            <div className="d-flex flex-column flex-lg-row gap-2 mt-3 mt-lg-0">
              <Link className="btn btn-outline-light" to="/login" role="button">
                Login
              </Link>
              <Link
                className="btn btn-primary"
                to="/signup"
                role="button"
              >
                SignUp
              </Link>
            </div>
          ) : (
            <button
              onClick={handleLogout}
              className="btn btn-danger mt-3 mt-lg-0"
            >
              LogOut
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
