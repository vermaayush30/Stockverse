import React from "react";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";
import RequireAuth from "./RequireAuth";

const Home = () => {
  return (
    <RequireAuth>
      <TopBar />
      <Dashboard />
    </RequireAuth>
  );
};

export default Home;