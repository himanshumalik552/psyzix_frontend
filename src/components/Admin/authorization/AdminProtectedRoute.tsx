import React from 'react';
import { Navigate } from 'react-router-dom';
import { hasValidToken } from '../../../utils/auth-functions';

const AdminProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isAuthenticated = hasValidToken();

  return isAuthenticated ? <>{children}</> : <Navigate to="/admin/login" replace />;
};

export default AdminProtectedRoute;