import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddVehicle({ onVehicleAdded }) {
  const [modelName, setModelName] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [brandId, setBrandId] = useState("");
  const [typeId, setTypeId] = useState("");
  const [file, setFile] = useState(null);

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [types, setTypes] = useState([]);

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");

  const navigate = useNavigate();

  // ---------------- Fetch dropdowns ----------------
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, brandRes, typeRes] = await Promise.all([
          fetch("http://localhost:8080/api/v1/categories/get/all"),
          fetch("http://localhost:8080/api/v1/brands/get/all"),
          fetch("http://localhost:8080/api/v1/types/get/all"),
        ]);

        const catData = await catRes.json();
        const brandData = await brandRes.json();
        const typeData = await typeRes.json();

        setCategories(catData.data || []);
        setBrands(brandData.data || []);
        setTypes(typeData.data || []);
      } catch (err) {
        showMessage("Failed to load dropdown data", "error");
      }
    };

    fetchData();
  }, []);

  const showMessage = (msg, type = "info") => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => setMessage(""), 4000);
  };

  // ---------------- Submit ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("adminToken");
    if (!token) {
      navigate("/admin/login");
      return;
    }

    const formData = new FormData();
    formData.append("modelName", modelName);
    formData.append("price", price);
    formData.append("categoryId", categoryId);
    formData.append("brandId", brandId);
    formData.append("typeId", typeId);
    if (file) formData.append("image", file); // ✅ Correct key

    try {
      const res = await fetch(
        "http://localhost:8080/api/v1/vehicles/admin/add",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      if (res.status === 401 || res.status === 403) {
        localStorage.removeItem("adminToken");
        navigate("/admin/login");
        return;
      }

      if (!res.ok) throw new Error("Add failed");

      showMessage("Vehicle added successfully", "success");

      // reset
      setModelName("");
      setPrice("");
      setCategoryId("");
      setBrandId("");
      setTypeId("");
      setFile(null);

      onVehicleAdded && onVehicleAdded();
    } catch (err) {
      showMessage("Server error", "error");
    }
  };

  return (
    <div className="container my-4 p-4 bg-dark text-light rounded">
      <h3>Add Vehicle</h3>

      {message && (
        <div className={`alert alert-${messageType === "error" ? "danger" : messageType}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" placeholder="Model Name"
          value={modelName} onChange={e => setModelName(e.target.value)} required />

        <input type="number" className="form-control mb-2" placeholder="Price"
          value={price} onChange={e => setPrice(e.target.value)} required />

        <select className="form-control mb-2" value={categoryId}
          onChange={e => setCategoryId(e.target.value)} required>
          <option value="">Select Category</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>{c.categoryName}</option>
          ))}
        </select>

        <select className="form-control mb-2" value={brandId}
          onChange={e => setBrandId(e.target.value)} required>
          <option value="">Select Brand</option>
          {brands.map(b => (
            <option key={b.id} value={b.id}>{b.name}</option>
          ))}
        </select>

        <select className="form-control mb-2" value={typeId}
          onChange={e => setTypeId(e.target.value)} required>
          <option value="">Select Type</option>
          {types.map(t => (
            <option key={t.id} value={t.id}>{t.typeName}</option>
          ))}
        </select>

        <input type="file" className="form-control mb-3"
          onChange={e => setFile(e.target.files[0])} />

        <button className="btn btn-success">Add Vehicle</button>
      </form>
    </div>
  );
}
