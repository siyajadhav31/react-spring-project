import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";
import { useAuth } from "../UserAuthContext";

export default function CartPage() {
  const { cartItems, removeFromCart, clearCart } = useCart();
  const { token } = useAuth();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="container mt-5 text-center">
        <h4>Your cart is empty 🛒</h4>
        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate("/user/vehicles")}
        >
          Browse Vehicles
        </button>
      </div>
    );
  }

  const subtotal = cartItems.reduce(
    (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
    0
  );
  const gst = subtotal * 0.18;
  const deliveryCharge = subtotal > 200000 ? 0 : 1500;
  const grandTotal = subtotal + gst + deliveryCharge;

  const handleCodCheckout = () => {
    if (!token) {
      alert("Please login first!");
      navigate("/user/login");
      return;
    }

    navigate("/user/cod-checkout", {
      state: { cartItems, totalAmount: grandTotal },
    });
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-4">🛒 My Cart</h3>

      <div className="row">
        <div className="col-md-8">
          {cartItems.map((item) => (
            <div key={item.id} className="card mb-3 shadow-sm">
              <div className="row g-0">
                <div className="col-md-4">
                  <img
                    src={
                      item.imageUrl ||
                      "http://localhost:8080/images/placeholder.png"
                    }
                    alt={item.modelName}
                    className="img-fluid rounded-start"
                    style={{ height: 150, objectFit: "cover" }}
                  />
                </div>
                <div className="col-md-8">
                  <div className="card-body">
                    <h5>{item.modelName}</h5>
                    <p>Price: ₹ {item.price?.toLocaleString()}</p>
                    <p>Quantity: {item.quantity || 1}</p>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="col-md-4">
          <div className="card shadow p-3">
            <h5>Price Details</h5>
            <hr />
            <p>
              Subtotal
              <span className="float-end">₹ {subtotal.toLocaleString()}</span>
            </p>
            <p>
              GST (18%)
              <span className="float-end">₹ {gst.toLocaleString()}</span>
            </p>
            <p>
              Delivery Charges
              <span className="float-end">
                {deliveryCharge === 0 ? "FREE" : `₹ ${deliveryCharge}`}
              </span>
            </p>
            <hr />
            <h5>
              Total
              <span className="float-end text-success">
                ₹ {grandTotal.toLocaleString()}
              </span>
            </h5>

            <button
              className="btn btn-success w-100 mt-3"
              onClick={handleCodCheckout}
            >
              Cash on Delivery 💵
            </button>
            <button
              className="btn btn-outline-secondary w-100 mt-2"
              onClick={clearCart}
            >
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
