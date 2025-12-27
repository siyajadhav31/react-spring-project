import React, { useEffect, useState } from "react";

export default function AddVehicleType() {
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const token = localStorage.getItem("adminToken");

  const fetchTypes = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/v1/types/get/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      setTypes(Array.isArray(data.data) ? data.data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTypes();
  }, []);

  const handleAddType = async (e) => {
    e.preventDefault();
    const name = e.target.typeName.value;
    if (!name) return alert("Type name required");

    try {
      const res = await fetch("http://localhost:8080/api/v1/types/admin/add", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ typeName: name }),
      });
      if (res.ok) {
        alert("Type added!");
        fetchTypes();
        e.target.reset();
      } else alert("Failed to add type");
    } catch (err) {
      alert("Error adding type");
    }
  };

  if (loading) return <div>Loading vehicle types...</div>;
  if (error) return <div className="text-danger">{error}</div>;

  return (
    <div className="container mt-4 p-4 bg-dark text-light rounded shadow-sm">
      <h2>Add Vehicle Type</h2>
      <form onSubmit={handleAddType} className="mb-3">
        <input
          name="typeName"
          placeholder="Type Name"
          className="form-control mb-2 bg-dark text-light border-light"
        />
        <button className="btn btn-primary w-100">Add Type</button>
      </form>
      <ul>
        {types.map((t) => (
          <li key={t.id}>{t.typeName || t.name}</li>
        ))}
      </ul>
    </div>
  );
}
