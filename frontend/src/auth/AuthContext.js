import React, { useState, useEffect, createContext } from "react";
import axios from "axios";

import { BACKEND_URL } from "../config";

axios.defaults.withCredentials = true;

const AuthContext = createContext({
  user: null,
  loading: true,
  login: async (email, password) => {},
  signup: async (email, password) => {},
  logout: async () => {},
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${BACKEND_URL}/auth/user`)
      .then((res) => setUser(res.data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const login = async (email, password) => {
    const res = await axios.post(`${BACKEND_URL}/auth/login`, { email, password });
    setUser(res.data.user);
    return res.data;
  };

  const signup = async (email, password) => {
    const res = await axios.post(`${BACKEND_URL}/auth/signup`, { email, password });
    setUser(res.data.user);
    return res.data;
  };

  const logout = async () => {
    await axios.post(`${BACKEND_URL}/auth/logout`);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;