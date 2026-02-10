import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Spinner } from 'react-bootstrap';

function ProtectedRoute({ children }) {
  const { token, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    // Show a spinner while checking for the token
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '100vh' }}>
        <Spinner animation="border" />
      </div>
    );
  }

  if (!token) {
    // If not logged in, redirect to the login page
    // 'replace' stops them from using the "back" button
    // 'state' remembers where they were trying to go
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // If logged in, show the component they asked for
  return children;
}

export default ProtectedRoute;