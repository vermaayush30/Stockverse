import React, { useState, useEffect, createContext, useContext } from "react";
import axios from "axios";

import { BACKEND_URL, FRONTEND_URL } from "../config";

export const DashboardAuthContext = createContext({
  user: null,
  logout: async () => {},
});

const RequireAuth = ({ children }) => {
  const [status, setStatus] = useState("checking");
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios
      .get(`${BACKEND_URL}/auth/user`)
      .then((res) => {
        setUser(res.data.user);
        setStatus("authed");
      })
      .catch(() => {
        setStatus("guest");
      });
  }, []);

  const logout = async () => {
    await axios.post(`${BACKEND_URL}/auth/logout`);
    window.location.href = FRONTEND_URL;
  };

  if (status === "checking") {
    return (
      <div style={{ textAlign: "center", marginTop: "20%" }}>
        Checking your session...
      </div>
    );
  }

  if (status === "guest") {
    window.location.href = `${FRONTEND_URL}/login`;
    return null;
  }

  return (
    <DashboardAuthContext.Provider value={{ user, logout }}>
      {children}
    </DashboardAuthContext.Provider>
  );
};

export const useDashboardAuth = () => useContext(DashboardAuthContext);

export default RequireAuth;