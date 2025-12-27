// src/admin/homeComponent/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const handleLogout = () => {
    localStorage.removeItem("admin"); // remove token + role + admin info
    window.location.href = "/admin/login"; // hard redirect
  };

  return (
    <nav className="navbar navbar-expand-lg shadow-sm" style={{ backgroundColor: "#1f1f1f" }}>
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold text-light" to="/admin">
          <i className="bi bi-car-front-fill me-2"></i> BuyMyRide
        </Link>
        <button 
          className="navbar-toggler bg-light"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item dropdown">
              <Link 
                className="nav-link dropdown-toggle text-info fw-semibold"
                role="button"
                data-bs-toggle="dropdown"
              >
                <i className="bi bi-speedometer2 me-1"></i> Vehicle
              </Link>
              <ul className="dropdown-menu dropdown-menu-dark shadow">
                <li><Link className="dropdown-item" to="/admin/add-vehicle"><i className="bi bi-car-front-fill me-2 text-primary"></i> Add Vehicle</Link></li>
                <li><Link className="dropdown-item" to="/admin/manage-vehicle"><i className="bi bi-wrench-adjustable-circle me-2 text-primary"></i> Manage Vehicle</Link></li>
                <li><Link className="dropdown-item" to="/admin/add-category"><i className="bi bi-folder-plus me-2 text-warning"></i> Add Category</Link></li>
                <li><Link className="dropdown-item" to="/admin/add-vehicle-brand"><i className="bi bi-building-fill-gear me-2 text-success"></i> Add Vehicle Brand</Link></li>
                <li><Link className="dropdown-item" to="/admin/add-vehicle-type"><i className="bi bi-grid-3x3-gap-fill me-2 text-danger"></i> Add Vehicle Type</Link></li>
              </ul>
            </li>
          </ul>
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <button 
                onClick={handleLogout} 
                className="btn btn-link nav-link text-danger fw-semibold" 
                style={{ textDecoration: 'none' }}
              >
                <i className="bi bi-box-arrow-right me-1"></i> Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
