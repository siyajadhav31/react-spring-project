// src/user/UserAuthContext.js
import React, { createContext, useContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode"; 

const UserAuthContext = createContext();

export const UserAuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("userToken") || "");
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (token) {
      localStorage.setItem("userToken", token);

      try {
        const decoded = jwtDecode(token); 
        setUser({
          name: decoded.name || decoded.sub, 
          email: decoded.email || decoded.sub,
          roles: decoded.roles || [],
        });
      } catch (err) {
        console.error("Invalid token", err);
        setUser(null);
      }

    } else {
      localStorage.removeItem("userToken");
      setUser(null);
    }
  }, [token]);

  const login = (newToken) => setToken(newToken);
  const logout = () => setToken("");

  const isLoggedIn = !!token;

  return (
    <UserAuthContext.Provider value={{ token, user, login, logout, isLoggedIn }}>
      {children}
    </UserAuthContext.Provider>
  );
};

export const useAuth = () => useContext(UserAuthContext);
