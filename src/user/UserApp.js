import React from "react";
import { Outlet } from "react-router-dom";
import UserNavbar from "./homeComponent/UserNavbar";

export default function UserApp() {
  return (
    <div>
      <UserNavbar />
      <Outlet />
    </div>
  );
}
