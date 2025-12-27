import React, { useEffect, useState } from "react";

export default function ManageVehicle() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem("adminToken");

  const fetchVehicles = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("http://localhost:8080/api/v1/vehicles/get/all", {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      if (!res.ok) {
        throw new Error(`Error: ${res.status}`);
      }

      const data = await res.json();

      // Remove stockNumber from each vehicle
      const vehiclesWithoutStock = data.data.map(({ stockNumber, ...rest }) => rest);

      setVehicles(vehiclesWithoutStock);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch vehicles. Check your token or permissions.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchVehicles();
  }, [token]);

  return (
    <div className="container my-4 p-4 bg-dark text-light rounded shadow-sm">
      <h3 className="mb-3">Manage Vehicles</h3>

      {loading && <div>Loading vehicles...</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && vehicles.length === 0 && (
        <div>No vehicles found.</div>
      )}

      {!loading && !error && vehicles.length > 0 && (
        <table className="table table-dark table-striped table-hover">
          <thead>
            <tr>
              <th>ID</th>
              <th>Price</th>
              <th>Category</th>
              <th>Brand</th>
              <th>Type</th>
              <th>Image</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map((v) => (
              <tr key={v.id}>
                <td>{v.id}</td>
                <td>{v.price}</td>
                <td>{v.categoryName}</td>
                <td>{v.brandName}</td>
                <td>{v.typeName}</td>
                <td>
                  <img
                    src={v.imageUrl}
                    alt={v.name}
                    style={{ width: 100 }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
