import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { setAuthToken } from '../api/api';

const ProtectedRoute: React.FC<{ role: string }> = ({ role }) => {
  const token = localStorage.getItem('token');
  if (token) {
    setAuthToken(token);
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const userRole = payload['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];
      if (userRole === role) {
        return <Outlet />;
      }
    } catch (err) {
      console.error('Invalid JWT token:', err);
    }
  }
  return <Navigate to="/login" />;
};

export default ProtectedRoute;