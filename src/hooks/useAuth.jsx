import React, { createContext, useContext, useState } from 'react';
import { getStoredAdminSession, loginDemoAdmin, logoutDemoAdmin } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [adminUser, setAdminUser] = useState(() => getStoredAdminSession());

  const login = (credentials) => {
    const result = loginDemoAdmin(credentials);
    if (result.ok) {
      setAdminUser(result.session);
    }
    return result;
  };

  const logout = () => {
    logoutDemoAdmin();
    setAdminUser(null);
  };

  return (
    <AuthContext.Provider value={{ adminUser, isAuthenticated: Boolean(adminUser), login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
