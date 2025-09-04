import React, { useContext, useState, useEffect, useCallback } from 'react';
import { getAuth, saveAuth, clearAuth } from '../auth.js';
import { api } from '../api.js';


export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(getAuth());

  const login = async (username, password) => {
    const res = await api.login(username, password);
    saveAuth(res.token, res.username, res.role);
    setAuth(getAuth());
    return res;
  };

  const signup = async (username, password, role) => {
    const res = await api.signup(username, password, role);
    saveAuth(res.token, res.username, res.role);
    setAuth(getAuth());
    return res;
  };

  const logout = useCallback(() => {
    clearAuth();
    setAuth(getAuth());
  }, []);

  useEffect(() => {
    // could add token validation refresh here
  }, []);

  return (
    <AuthContext.Provider value={{ auth, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

const AuthContext = React.createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(getAuth());

  const login = async (username, password) => {
    const res = await api.login(username, password);
    saveAuth(res.token, res.username, res.role);
    setAuth(getAuth());
    return res;
  };

  const signup = async (username, password, role) => {
    const res = await api.signup(username, password, role);
    saveAuth(res.token, res.username, res.role);
    setAuth(getAuth());
    return res;
  };

  const logout = useCallback(() => {
    clearAuth();
    setAuth(getAuth());
  }, []);

  useEffect(() => {
    // could add token validation refresh here
  }, []);

  return (
    <AuthContext.Provider value={{ auth, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}