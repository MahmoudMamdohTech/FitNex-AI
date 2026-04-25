import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/authService';
import { userService } from '../services/userService';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loadingContext, setLoadingContext] = useState(true);

  // Check token on mount
  useEffect(() => {
    const init = async () => {
      const token = localStorage.getItem('fitnex_token');
      try {
        if (token) {
          const profile = await userService.getProfile();
          setUser(profile);
        }
      } catch (e) {
        console.error("Auth init error:", e);
        localStorage.removeItem('fitnex_token');
      } finally {
        setLoadingContext(false);
      }
    };
    init();
    
    // Safety timeout to ensure app boots no matter what
    const timeout = setTimeout(() => setLoadingContext(false), 2000);
    return () => clearTimeout(timeout);
  }, []);

  const login = useCallback(async (email, password) => {
    const loggedInUser = await authService.login(email, password);
    setUser(loggedInUser);
    return loggedInUser;
  }, []);

  const signup = useCallback(async (username, email, password) => {
    const newUser = await authService.signup(username, email, password);
    setUser(newUser);
    return newUser;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
  }, []);

  if (loadingContext) return null; // or a spinner

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
};
