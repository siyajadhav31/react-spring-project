import React, { useEffect, useState } from "react";

export default function AddVehicleBrand() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const token = localStorage.getItem("adminToken");

  const fetchBrands = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/v1/brands/get/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      setBrands(Array.isArray(data.data) ? data.data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  const handleAddBrand = async (e) => {
    e.preventDefault();
    const name = e.target.brandName.value;
    if (!name) return alert("Brand name required");

    try {
      const res = await fetch("http://localhost:8080/api/v1/brands/admin/add", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ name }),
      });
      if (res.ok) {
        alert("Brand added!");
        fetchBrands();
        e.target.reset();
      } else alert("Failed to add brand");
    } catch (err) {
      alert("Error adding brand");
    }
  };

  if (loading) return <div>Loading brands...</div>;
  if (error) return <div className="text-danger">{error}</div>;

  return (
    <div className="container mt-4 p-4 bg-dark text-light rounded shadow-sm">
      <h2>Add Vehicle Brand</h2>
      <form onSubmit={handleAddBrand} className="mb-3">
        <input
          name="brandName"
          placeholder="Brand Name"
          className="form-control mb-2 bg-dark text-light border-light"
        />
        <button className="btn btn-primary w-100">Add Brand</button>
      </form>
      <ul>
        {brands.map((b) => (
          <li key={b.id}>{b.name}</li>
        ))}
      </ul>
    </div>
  );
}
