import React, { createContext, useContext, useState } from "react";

interface AuthContextType {
  isAuthenticated: boolean;
  user: { id: number; name: string } | null;
  login: (user: { id: number; name: string }) => void;
  logout: () => void;
  register: (username: string, password: string) => Promise<{ id: number; name: string }>;
}

export const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false, // Default to not authenticated
  user: null, // No user by default
  login: () => {},
  logout: () => {},
  register: async () => ({ id: 0, name: "" }),
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ id: number; name: string } | null>(null);

  const login = (user: { id: number; name: string }) => {
    setIsAuthenticated(true);
    setUser(user);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  const register = async (username: string, password: string) => {
    // Simulate API call
    const newUser = { id: Date.now(), name: username };
    setUser(newUser);
    setIsAuthenticated(true);
    return newUser;
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};
