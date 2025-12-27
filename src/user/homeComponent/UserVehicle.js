// src/user/homeComponent/UserVehicle.js
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";
import { useAuth } from "../UserAuthContext";

export default function UserVehicle() {
  const { categoryName } = useParams(); // from URL: /user/vehicles/category/Bike
  const { addToCart } = useCart();
  const { token } = useAuth();
  const navigate = useNavigate();

  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [types, setTypes] = useState([]);

  const [filters, setFilters] = useState({
    category: categoryName || "",
    brand: "",
    type: "",
    sort: "asc",
  });

  // --------------- FETCH DROPDOWN DATA ----------------
  useEffect(() => {
    const fetchDropdowns = async () => {
      try {
        const [catRes, brandRes, typeRes] = await Promise.all([
          fetch("http://localhost:8080/api/v1/categories/get/all"),
          fetch("http://localhost:8080/api/v1/brands/get/all"),
          fetch("http://localhost:8080/api/v1/types/get/all"),
        ]);

        const [catData, brandData, typeData] = await Promise.all([
          catRes.json(),
          brandRes.json(),
          typeRes.json(),
        ]);

        setCategories(catData.data || []);
        setBrands(brandData.data || []);
        setTypes(typeData.data || []);

        if (categoryName) {
          const matched = (catData.data || []).find(
            c => c.categoryName.toLowerCase() === categoryName.toLowerCase()
          );
          if (matched) setFilters(prev => ({ ...prev, category: matched.categoryName }));
        }
      } catch (err) {
        console.error("Dropdown fetch error:", err);
      }
    };

    fetchDropdowns();
  }, [categoryName]);

  // ---------------- FETCH VEHICLES ----------------
  useEffect(() => {
    const fetchVehicles = async () => {
      if (!token) {
        navigate("/user/login");
        return;
      }

      setLoading(true);
      setError(null);

      try {
        let url = `http://localhost:8080/api/v1/vehicles/filter?`;
        if (filters.category) url += `category=${filters.category}&`;
        if (filters.brand) url += `brand=${filters.brand}&`;
        if (filters.type) url += `type=${filters.type}&`;
        if (filters.sort) url += `sort=${filters.sort}`;

        const res = await fetch(url, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();

        if (!res.ok) throw new Error(data.message || "Failed to fetch vehicles");

        setVehicles(data.data || []);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicles();
  }, [filters, token, navigate]);

  if (loading) return <p className="text-center mt-4">Loading vehicles...</p>;
  if (error) return <p className="text-danger text-center">{error}</p>;

  return (
    <div className="container mt-4">
      <h4 className="mb-3">Vehicles</h4>

      {/* CATEGORY FILTER BUTTONS */}
      <div className="mb-3">
        {categories.map(c => (
          <button
            key={c.id}
            className={`btn btn-sm me-2 mb-2 ${filters.category === c.categoryName ? "btn-success" : "btn-outline-secondary"}`}
            onClick={() => setFilters(prev => ({ ...prev, category: c.categoryName }))}
          >
            {c.categoryName}
          </button>
        ))}
        <button
          className="btn btn-sm btn-outline-secondary mb-2"
          onClick={() => setFilters(prev => ({ ...prev, category: "" }))}
        >
          All
        </button>
      </div>

      {/* FILTER DROPDOWNS */}
      <div className="row g-2 mb-3">
        <div className="col-md-3">
          <select
            className="form-select"
            value={filters.brand}
            onChange={e => setFilters(prev => ({ ...prev, brand: e.target.value }))}
          >
            <option value="">All Brands</option>
            {brands.map(b => <option key={b.id} value={b.name}>{b.name}</option>)}
          </select>
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            value={filters.type}
            onChange={e => setFilters(prev => ({ ...prev, type: e.target.value }))}
          >
            <option value="">All Types</option>
            {types.map(t => <option key={t.id} value={t.typeName}>{t.typeName}</option>)}
          </select>
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            value={filters.sort}
            onChange={e => setFilters(prev => ({ ...prev, sort: e.target.value }))}
          >
            <option value="asc">Price: Low to High</option>
            <option value="desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* VEHICLES GRID */}
      <div className="row g-3">
        {vehicles.length === 0 ? (
          <p>No vehicles found</p>
        ) : (
          vehicles.map(v => (
            <div key={v.id} className="col-md-3">
              <div className="card h-100 shadow-sm">
                <img
                  src={v.imageUrl || "http://localhost:8080/images/placeholder.png"}
                  alt={v.modelName}
                  className="card-img-top"
                  style={{ height: 180, objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <h6>{v.modelName}</h6>
                  <p><b>Brand:</b> {v.brandName}</p>
                  <p><b>Type:</b> {v.typeName}</p>
                  <p className="fw-bold">₹ {v.price?.toLocaleString()}</p>
                  <button className="btn btn-success mt-auto" onClick={() => addToCart(v)}>
                    Add to Cart 🛒
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
