import { createContext, useContext, useState, useEffect } from 'react';
import { login as apiLogin } from '../services/api.js';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

function isTokenExpired(token) {
  try {
    const payload = JSON.parse(atob(token));
    return payload.exp < Date.now();
  } catch {
    return true;
  }
}

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    const adminData = localStorage.getItem('adminData');
    if (token && adminData) {
      if (isTokenExpired(token)) {
        // Token expired — clear it
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminData');
      } else {
        setAdmin(JSON.parse(adminData));
      }
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    const data = await apiLogin(username, password);
    localStorage.setItem('adminToken', data.token);
    localStorage.setItem('adminData', JSON.stringify(data.admin));
    setAdmin(data.admin);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminData');
    setAdmin(null);
  };

  return (
    <AuthContext.Provider value={{ admin, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
