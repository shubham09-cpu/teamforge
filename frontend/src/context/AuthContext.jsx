import React, { createContext, useState, useEffect } from 'react';
import { TOKEN_KEY } from '../utils/constants';
import authService from '../services/auth.service';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On first load, if a token exists in localStorage, verify it with the
  // backend and restore the logged-in user's session.
  useEffect(() => {
    const checkLoggedIn = async () => {
      const token = localStorage.getItem(TOKEN_KEY);
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await authService.getMe();
        setUser(res.data.user);
      } catch (error) {
        // Token invalid/expired — clear it
        localStorage.removeItem(TOKEN_KEY);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkLoggedIn();
  }, []);

  const register = async (name, email, password) => {
    const res = await authService.register(name, email, password);
    localStorage.setItem(TOKEN_KEY, res.data.token);
    setUser(res.data.user);
    return res;
  };

  const login = async (email, password) => {
    const res = await authService.login(email, password);
    localStorage.setItem(TOKEN_KEY, res.data.token);
    setUser(res.data.user);
    return res;
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};