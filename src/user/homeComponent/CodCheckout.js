import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";
import { useAuth } from "../UserAuthContext";
import { jwtDecode } from "jwt-decode";

export default function CodCheckout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const { token } = useAuth();

  const cartItems = location.state?.cartItems || [];
  const totalAmount = location.state?.totalAmount || 0;

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Decode JWT
  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const decoded = jwtDecode(token);
      setUser({
        name: decoded.name,
        email: decoded.email,
      });
    } catch (err) {
      console.error("JWT decode error:", err);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [token]);

  // Route guard
  useEffect(() => {
    if (loading) return;

    if (!token) navigate("/user/login");
    else if (cartItems.length === 0) navigate("/user/cart");
  }, [loading, token, cartItems, navigate]);

  const handleConfirmOrder = async () => {
    try {
      for (let item of cartItems) {
        const res = await fetch(
          "http://localhost:8080/api/v1/purchases/cod",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              vehicle: { id: item.id },
              buyerName: user.name,
              buyerEmail: user.email,
              paymentMethod: "Cash on Delivery",
            }),
          }
        );

        if (!res.ok) {
          throw new Error("Order failed");
        }
      }

      clearCart();
      alert("✅ Order placed successfully (COD)");
      navigate("/user/vehicles");
    } catch (err) {
      console.error(err);
      alert("❌ Failed to place order");
    }
  };

  if (loading) {
    return <div className="text-center mt-5">Loading...</div>;
  }

  return (
    <div className="container mt-4">
      <h3 className="mb-3">💵 Cash on Delivery</h3>

      <div className="card shadow p-3 mb-3">
        <h5>Order Summary</h5>
        <hr />
        {cartItems.map((item) => (
          <div key={item.id} className="d-flex justify-content-between mb-2">
            <div>
              <strong>{item.modelName}</strong>
              <div className="text-muted">
                Qty: {item.quantity || 1}
              </div>
            </div>
            <div>
              ₹ {(item.price * (item.quantity || 1)).toLocaleString()}
            </div>
          </div>
        ))}
        <hr />
        <h5 className="text-success">
          Total Payable: ₹ {Number(totalAmount).toLocaleString()}
        </h5>
      </div>

      <button
        className="btn btn-success w-100"
        onClick={handleConfirmOrder}
      >
        Confirm COD Order ✅
      </button>

      <button
        className="btn btn-outline-secondary w-100 mt-2"
        onClick={() => navigate("/user/cart")}
      >
        Back to Cart
      </button>
    </div>
  );
}
