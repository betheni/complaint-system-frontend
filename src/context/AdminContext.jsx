import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [initialized, setInitialized] = useState(false);

  const TOKEN_KEY = 'adminToken';

  // Initialize context from localStorage on mount
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const storedToken = localStorage.getItem(TOKEN_KEY);
        if (storedToken) {
          setToken(storedToken);
          // Verify token is still valid
          verifyToken(storedToken);
        } else {
          setInitialized(true);
          setLoading(false);
        }
      } catch (err) {
        console.error('Auth initialization error:', err);
        localStorage.removeItem(TOKEN_KEY);
        setInitialized(true);
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const verifyToken = async (tokenToVerify) => {
    try {
      setLoading(true);
      const res = await fetch('http://localhost:5000/api/admin/profile', {
        headers: { 'Authorization': `Bearer ${tokenToVerify}` }
      });

      if (!res.ok) throw new Error('Session expired');

      const data = await res.json();
      setUser(data.admin);
      setError(null);
      setInitialized(true);
    } catch (err) {
      console.error('Token verification failed:', err);
      localStorage.removeItem(TOKEN_KEY);
      setUser(null);
      setToken(null);
      setError(err.message);
      setInitialized(true);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch('http://localhost:5000/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        const msg = data.message || 'Login failed';
        setError(msg);
        return { success: false, error: msg };
      }

      // Persist token and update state
      localStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setUser(data.user);
      setError(null);
      setInitialized(true);

      return { success: true, data };
    } catch (err) {
      const msg = err.message || 'Network error';
      setError(msg);
      return { success: false, error: msg };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
    setError(null);
    setInitialized(true);
  };

  const value = {
    user,
    admin: user,
    token,
    loading,
    error,
    initialized,
    isAuthenticated: !!token && !!user,
    userRole: user?.role || 'User',
    login,
    logout,
    verifyToken,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
