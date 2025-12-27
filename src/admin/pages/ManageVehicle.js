// src/admin/pages/ManageVehicle.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./imageHover.css";

export default function ManageVehicle() {
  const [vehicles, setVehicles] = useState([]);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info"); // info, success, error
  const navigate = useNavigate();
  const token = localStorage.getItem("adminToken");

  // ------------------ FETCH VEHICLES ------------------
  const fetchVehicles = async () => {
    if (!token) {
      showMessage("Admin login required", "error");
      return;
    }

    try {
      const res = await fetch("http://localhost:8080/api/v1/vehicles/get/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();

      if (res.ok && Array.isArray(data.data)) {
        setVehicles(data.data);
      } else {
        showMessage(data.message || "Failed to fetch vehicles", "error");
      }
    } catch (err) {
      console.error(err);
      showMessage("Error fetching vehicles", "error");
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  // ------------------ SHOW TEMP MESSAGE ------------------
  const showMessage = (msg, type = "info") => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => setMessage(""), 4000); // disappear after 4s
  };

  // ------------------ DELETE VEHICLE ------------------
  const deleteVehicle = async (id) => {
    if (!window.confirm("Are you sure you want to delete this vehicle?")) return;

    try {
      const res = await fetch(`http://localhost:8080/api/v1/vehicles/delete/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();

      if (res.ok) {
        setVehicles((prev) => prev.filter((v) => v.id !== id));
        showMessage("Vehicle deleted successfully!", "success");
      } else {
        showMessage(data.message || "Failed to delete vehicle", "error");
      }
    } catch (err) {
      console.error(err);
      showMessage("Error deleting vehicle", "error");
    }
  };

  return (
    <div className="container my-4 p-4 bg-dark text-light rounded shadow-sm">
      <h3 className="mb-3">Manage Vehicles</h3>

      {message && (
        <div className={`alert alert-${messageType === "error" ? "danger" : messageType}`}>
          {message}
        </div>
      )}

      <table className="table table-dark table-striped table-hover">
        <thead>
          <tr>
            <th>ID</th>
            <th>Category</th>
            <th>Brand</th>
            <th>Type</th>
            <th>Price</th>
            <th>Image</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {vehicles.length === 0 ? (
            <tr>
              <td colSpan="8" className="text-center">No vehicles found.</td>
            </tr>
          ) : (
            vehicles.map((v) => (
              <tr key={v.id}>
                <td>{v.id}</td>
                <td>{v.categoryName}</td>
                <td>{v.brandName}</td>
                <td>{v.typeName}</td>
                <td>{v.price}</td>
                <td>
                  {v.imageUrl && (
                    <div className="vehicle-image-container">
                      <img
                        src={v.imageUrl}
                        className="vehicle-image"
                        alt={v.modelName}
                      />
                    </div>
                  )}
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    onClick={() =>
                      navigate(`/admin/update-vehicle/${v.id}`, { state: { vehicle: v } })
                    }
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => deleteVehicle(v.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
