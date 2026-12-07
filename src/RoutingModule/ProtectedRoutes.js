import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

export default function ProtectedRoutes() {
  const token = window.sessionStorage.getItem('TokenValue');
  return token ? <Outlet /> : <Navigate to="/LoginPage" replace />;
}
