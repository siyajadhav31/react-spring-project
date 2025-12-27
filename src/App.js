// src/App.js
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UserAuthProvider } from "./UserAuthContext";
import { CartProvider } from "./CartContext"; // import cart context

// -------- User pages --------
import UserRegister from "./homeComponent/UserRegister";
import UserLogin from "./homeComponent/UserLogin";
import UserVehicle from "./homeComponent/UserVehicle";
import UserNavbar from "./homeComponent/UserNavbar";
import CartPage from "./homeComponent/CartPage";
import CodCheckout from "./homeComponent/CodCheckout";

// -------- Admin pages --------
import AdminLogin from "./admin/AdminLogin";
import AdminApp from "./admin/AdminApp";
import ProtectedRoute from "./admin/ProtectedRoute";
import Dashboard from "./admin/homeComponent/Dashboard";
import AddVehicle from "./admin/AddVehicle";

function App() {
  return (
    <UserAuthProvider>
      <CartProvider>
        <BrowserRouter>
          {/* User Navbar always visible */}
          <UserNavbar />

          <Routes>
            {/* -------- User Routes -------- */}
            <Route path="/user/register" element={<UserRegister />} />
            <Route path="/user/login" element={<UserLogin />} />
            <Route path="/user/vehicles" element={<UserVehicle />} />
            <Route path="/user/cart" element={<CartPage />} />
            <Route path="/user/cod-checkout" element={<CodCheckout />} />

            {/* -------- Admin Login -------- */}
            <Route path="/admin/login" element={<AdminLogin />} />

            {/* -------- Protected Admin Routes -------- */}
            <Route element={<ProtectedRoute />}>
              <Route path="/admin" element={<AdminApp />}>
                {/* Dashboard is default */}
                <Route index element={<Dashboard />} />
                <Route path="dashboard" element={<Dashboard />} />

                {/* Other admin pages */}
                <Route path="add-vehicle" element={<AddVehicle />} />
                {/* Add more admin routes like manage-vehicle here */}
              </Route>
            </Route>

            {/* Fallback route */}
            <Route path="*" element={<p>Page Not Found</p>} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </UserAuthProvider>
  );
}

export default App;
