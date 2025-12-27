import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../UserAuthContext";

export default function UserNavbar() {
  const { isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/user/register");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold" to="/user/vehicles">
          🚗 BuyMyRide
        </Link>

        <ul className="navbar-nav ms-3">
          <li className="nav-item">
            <Link className="nav-link" to="/user/vehicles">
              Browse Vehicles
            </Link>
          </li>
        </ul>

        {isLoggedIn && (
          <ul className="navbar-nav ms-2">
            <li className="nav-item">
              <Link className="nav-link" to="/user/cart">🛒 Cart</Link>
            </li>
          </ul>
        )}

        <ul className="navbar-nav ms-auto">
          {!isLoggedIn ? (
            <li className="nav-item">
              <Link className="nav-link" to="/user/register">Register</Link>
            </li>
          ) : (
            <li className="nav-item">
              <button
                className="btn btn-link nav-link text-danger"
                onClick={handleLogout}
              >
                Logout
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}
