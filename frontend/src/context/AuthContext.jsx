import React, { createContext, useState, useEffect } from 'react';
import { TOKEN_KEY } from '../utils/constants';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Placeholder: in Module 5 we'll verify the token with the backend
    // and fetch the logged-in user's profile here.
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      setLoading(false);
    }
    // TODO (Module 5): fetch current user using the token
  }, []);

  const login = (userData, token) => {
    localStorage.setItem(TOKEN_KEY, token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};