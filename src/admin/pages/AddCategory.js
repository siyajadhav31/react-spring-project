import React, { useEffect, useState } from "react";

export default function AddCategory() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const token = localStorage.getItem("adminToken");

  const fetchCategories = async () => {
    try {
      const res = await fetch("http://localhost:8080/api/v1/categories/get/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      setCategories(Array.isArray(data.data) ? data.data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAddCategory = async (e) => {
    e.preventDefault();
    const name = e.target.categoryName.value;
    if (!name) return alert("Category name required");

    try {
      const res = await fetch("http://localhost:8080/api/v1/categories/admin/add", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ categoryName: name }),
      });
      if (res.ok) {
        alert("Category added!");
        fetchCategories();
        e.target.reset();
      } else alert("Failed to add category");
    } catch (err) {
      alert("Error adding category");
    }
  };

  if (loading) return <div>Loading categories...</div>;
  if (error) return <div className="text-danger">{error}</div>;

  return (
    <div className="container mt-4 p-4 bg-dark text-light rounded shadow-sm">
      <h2>Add Category</h2>
      <form onSubmit={handleAddCategory} className="mb-3">
        <input
          name="categoryName"
          placeholder="Category Name"
          className="form-control mb-2 bg-dark text-light border-light"
        />
        <button className="btn btn-primary w-100">Add Category</button>
      </form>
      <ul>
        {categories.map((c) => (
          <li key={c.id}>{c.categoryName || c.name}</li>
        ))}
      </ul>
    </div>
  );
}
