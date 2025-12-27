import React from "react";
import Navbar from "./homeComponent/Navbar";
import { Outlet } from "react-router-dom";

export default function AdminApp() {
  return (
    <>
      <Navbar />  {/* Admin Navbar */}
      <div className="container mt-4">
        <Outlet /> {/* Renders dashboard or other admin pages */}
      </div>
    </>
  );
}
