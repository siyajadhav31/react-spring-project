const BASE_URL = "http://localhost:8080/api/v1/purchases";

export const placeCodOrder = async (orderData) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${BASE_URL}/cod`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(orderData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "COD order failed");
  }

  return data;
};
