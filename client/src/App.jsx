import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

// 1. Import the guard component
import ProtectedRoute from './components/ProtectedRoute';

// 2. Import the auth hook
import { useAuth } from './context/AuthContext';

function App() {
  const { token, loading } = useAuth();

  // This component redirects logged-in users away from login/register
  const PublicRoute = ({ children }) => {
    if (loading) return null; // Or a spinner
    return token ? <Navigate to="/" replace /> : children;
  };

  return (
    <Routes>
      {/* --- Protected Route --- */}
      <Route 
        path="/" 
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } 
      />

      {/* --- Public Routes --- */}
      <Route 
        path="/login" 
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        } 
      />
      <Route 
        path="/register" 
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        } 
      />
    </Routes>
  );
}

export default App;