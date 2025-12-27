import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";
import { useAuth } from "../UserAuthContext";

export default function VehicleDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { token } = useAuth();
  const navigate = useNavigate();

  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token) {
      navigate("/user/login");
      return;
    }

    const fetchVehicle = async () => {
      try {
        const res = await fetch(`http://localhost:8080/api/v1/vehicles/get/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const text = await res.text();
        const data = text ? JSON.parse(text) : {};

        if (!res.ok) throw new Error(data.message || "Vehicle not found");
        setVehicle(data.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicle();
  }, [id, token, navigate]);

  if (loading) return <p className="text-center mt-4">Loading...</p>;
  if (error) return <p className="text-danger text-center">{error}</p>;
  if (!vehicle) return <p className="text-center">Vehicle not found</p>;

  const handleCodCheckout = () => {
    navigate("/user/cod-checkout", { state: { cartItems: [vehicle], totalAmount: vehicle.price } });
  };

  return (
    <div className="container mt-4">
      <Link to="/user/vehicles" className="btn btn-secondary mb-3">← Back</Link>
      <div className="card shadow p-3 mx-auto" style={{ maxWidth: 700 }}>
        <div className="row g-3">
          <div className="col-md-5">
            <img src={vehicle.imageUrl} alt={vehicle.modelName} className="img-fluid rounded" style={{ maxHeight: 250, objectFit: "cover" }} />
          </div>
          <div className="col-md-7">
            <h3>{vehicle.modelName}</h3>
            <h5 className="text-success">₹ {vehicle.price?.toLocaleString()}</h5>
            <p><b>Brand:</b> {vehicle.brandName}</p>
            <p><b>Type:</b> {vehicle.typeName}</p>
            <p><b>Category:</b> {vehicle.categoryName}</p>

            <button className="btn btn-success w-100 mt-2" onClick={() => addToCart(vehicle)}>Add to Cart 🛒</button>
            <button className="btn btn-primary w-100 mt-2" onClick={handleCodCheckout}>Cash on Delivery 💵</button>
          </div>
        </div>
      </div>
    </div>
  );
}
