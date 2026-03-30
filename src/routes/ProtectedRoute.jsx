import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import useLocalStorage from '../hooks/useLocalStorage';

export const ProtectedRoute = () => {
  const [token] = useLocalStorage('jwt_token', null);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Assuming role-based protection (could check decoded token here)
  return <Outlet />;
};

export default ProtectedRoute;
