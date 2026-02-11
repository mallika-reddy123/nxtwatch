import React from "react";
import { Navigate } from "react-router-dom";
import Cookies from "js-cookie";

const ProtectedRoute = ({ children }) => {
  const jwtToken = Cookies.get("jwt_token");

  return jwtToken !== undefined ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
