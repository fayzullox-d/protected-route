/** @format */

import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { getCurrentUser } from "../api/auth";

export default function ProtectedRoute({ children, requiredRole = "admin" }) {
  const location = useLocation();
  const user = getCurrentUser();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/" replace />;
  }

  return children;
}
