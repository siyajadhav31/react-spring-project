import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Contexts
import { CartProvider } from "./user/CartContext";
import { UserAuthProvider } from "./user/UserAuthContext";

// USER
import UserApp from "./user/UserApp";
import HomePage from "./user/homeComponent/Homepage";
import UserVehicle from "./user/homeComponent/UserVehicle";
import VehicleDetails from "./user/homeComponent/VehicleDetails";
import UserRegister from "./user/homeComponent/UserRegister";
import UserLogin from "./user/homeComponent/UserLogin";
import CartPage from "./user/homeComponent/CartPage";
import CodCheckout from "./user/homeComponent/CodCheckout";
import UserProtectedRoute from "./user/UserProtectedRoute";

// ADMIN
import AdminApp from "./admin/AdminApp";
import ProtectedRoute from "./admin/ProtectedRoute";
import ManageVehicle from "./admin/pages/ManageVehicle";
import AddVehicle from "./admin/pages/AddVehicle";
import AddCategory from "./admin/pages/AddCategory";
import AddVehicleBrand from "./admin/pages/AddVehicleBrand";
import AddVehicleType from "./admin/pages/AddVehicleType";
import UpdateVehicle from "./admin/pages/UpdateVehicle";
import AdminLogin from "./admin/pages/AdminLogin";

// COMMON
import ErrorComponent from "./ErrorComponent";

// CSS
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";

// ---------------- ROUTER ----------------

const router = createBrowserRouter([
  {
    path: "/user",
    element: <UserApp />,
    errorElement: <ErrorComponent />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "register", element: <UserRegister /> },
      { path: "login", element: <UserLogin /> },

      {
        element: <UserProtectedRoute />,
        children: [
          { path: "vehicles", element: <UserVehicle /> },
          { path: "vehicles/category/:category", element: <UserVehicle /> },
          { path: "vehicle/:id", element: <VehicleDetails /> },
          { path: "cart", element: <CartPage /> },

          { path: "cod-checkout", element: <CodCheckout /> },
        ],
      },
    ],
  },

  {
    path: "/admin",
    element: <ProtectedRoute />,
    errorElement: <ErrorComponent />,
    children: [
      {
        element: <AdminApp />,
        children: [
          { index: true, element: <ManageVehicle /> },
          { path: "manage-vehicle", element: <ManageVehicle /> },
          { path: "add-vehicle", element: <AddVehicle /> },
          { path: "add-category", element: <AddCategory /> },
          { path: "add-vehicle-brand", element: <AddVehicleBrand /> },
          { path: "add-vehicle-type", element: <AddVehicleType /> },
          { path: "update-vehicle/:id", element: <UpdateVehicle /> },
        ],
      },
    ],
  },

  { path: "/admin/login", element: <AdminLogin /> },
  { path: "*", element: <ErrorComponent /> },
]);

// ---------------- RENDER ----------------

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <UserAuthProvider>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </UserAuthProvider>
  </React.StrictMode>
);
