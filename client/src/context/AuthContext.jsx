import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import setAuthToken from '../utils/setAuthToken';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // This effect runs on app load to check if a token exists
  useEffect(() => {
    if (token) {
      setAuthToken(token);
      // We could add a 'loadUser' endpoint, but for now, 
      // let's just decode the token (a full-stack app would verify it)
      // For simplicity, we'll set user in the login function
      // and just set loading to false.
      setLoading(false); 
    } else {
      setLoading(false);
    }
  }, [token]);

  // Login Function
  const login = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
    setAuthToken(newToken);
    setLoading(false);
    // In a real app, you'd decode the token or fetch user data
    // For now, the app is "logged in" because the token is set.
  };

  // Logout Function
  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
    setAuthToken(null); // Clear the axios header
  };

  return (
    <AuthContext.Provider value={{ token, user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to easily use the context
export const useAuth = () => {
  return useContext(AuthContext);
};