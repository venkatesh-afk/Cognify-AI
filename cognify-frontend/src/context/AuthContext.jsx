
import { createContext, useContext, useState } from "react";
import authService from "../services/authService";

// Create Context
const AuthContext = createContext(null);

// Provider Component
export function AuthProvider({ children }) {
  const [token, setToken] = useState(
    () => localStorage.getItem("token")
  );

  const [user, setUser] = useState(null);

  // Login
  const login = async (credentials) => {
    const response = await authService.login(credentials);

    // Store JWT token
    localStorage.setItem("token", response.token);
    setToken(response.token);

    // Fetch user profile
    const profile = await authService.getProfile();
    setUser(profile);

    return profile;
  };

  // Register
  const register = async (userData) => {
    return await authService.register(userData);
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  const value = {
    token,
    user,
    login,
    register,
    logout,
    isAuthenticated: !!token,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom Hook
export function useAuth() {
  return useContext(AuthContext);
}
