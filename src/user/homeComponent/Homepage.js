import React from 'react';
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <div className="container mt-5">

      {/* Hero Section */}
      <div
        className="text-center p-5 rounded-3 mb-5 shadow text-light"
        style={{
          background: 'linear-gradient(135deg, #1f4037, #99f2c8)',
          minHeight: '350px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <h1 className="display-4 fw-bold animate__animated animate__fadeInDown">
          Welcome to BuyMyRide!
        </h1>
        <p className="lead animate__animated animate__fadeInUp">
          Find your dream vehicle or manage your orders effortlessly.
        </p>
        <Link
          to="/user/vehicles"
          className="btn btn-primary btn-lg mt-3 animate__animated animate__bounce"
          style={{ background: 'linear-gradient(90deg, #1CB5E0, #000851)', border: 'none' }}
        >
          Browse Vehicles
        </Link>
      </div>

      {/* Features Section */}
      <div className="row text-center mb-5">
        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm border-0 feature-card">
            <div className="card-body">
              <i className="bi bi-shield-lock-fill display-4 text-info mb-3"></i>
              <h5 className="card-title fw-bold">Trusted Platform</h5>
              <p className="card-text">
                All transactions are encrypted. Your data is safe with us.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm border-0 feature-card">
            <div className="card-body">
              <i className="bi bi-emoji-smile-fill display-4 text-success mb-3"></i>
              <h5 className="card-title fw-bold">Customer Support</h5>
              <p className="card-text">24/7 support for a smooth buying experience.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-4">
          <div className="card h-100 shadow-sm border-0 feature-card">
            <div className="card-body">
              <i className="bi bi-cash-stack display-4 text-warning mb-3"></i>
              <h5 className="card-title fw-bold">Cash on Delivery</h5>
              <p className="card-text">Pay for your vehicle safely when it’s delivered to you.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Call-to-Action Section */}
      <div className="text-center p-5 bg-light rounded-3 shadow">
        <h2 className="fw-bold">Ready to find your perfect ride?</h2>
        <p className="mb-4">Sign in to explore exclusive deals and offers.</p>
        <Link
          to="/user/login"
          className="btn btn-primary btn-lg"
          style={{ background: 'linear-gradient(90deg, #1CB5E0, #000851)', border: 'none' }}
        >
          Get Started
        </Link>
      </div>

      {/* Styles */}
      <style>{`
        .feature-card:hover {
          transform: translateY(-10px);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          box-shadow: 0 15px 30px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
}
