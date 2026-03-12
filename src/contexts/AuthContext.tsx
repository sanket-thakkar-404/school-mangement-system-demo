import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";

export type UserRole = "admin" | "teacher" | "parent" | "student";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
  pendingVerification: string | null;
  setPendingVerification: (email: string | null) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo
const MOCK_USERS: Record<string, User & { password: string }> = {
  "admin@school.edu": { id: "1", name: "Dr. Sarah Mitchell", email: "admin@school.edu", role: "admin", password: "admin123" },
  "teacher@school.edu": { id: "2", name: "Mr. James Wilson", email: "teacher@school.edu", role: "teacher", password: "teacher123" },
  "parent@school.edu": { id: "3", name: "Mrs. Emily Davis", email: "parent@school.edu", role: "parent", password: "parent123" },
  "student@school.edu": { id: "4", name: "Alex Johnson", email: "student@school.edu", role: "student", password: "student123" },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("erp_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [isLoading, setIsLoading] = useState(false);
  const [pendingVerification, setPendingVerification] = useState<string | null>(null);

  const login = useCallback(async (email: string, password: string) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    const mockUser = MOCK_USERS[email.toLowerCase()];
    if (!mockUser || mockUser.password !== password) {
      setIsLoading(false);
      throw new Error("Invalid email or password");
    }
    const { password: _, ...userData } = mockUser;
    setUser(userData);
    localStorage.setItem("erp_user", JSON.stringify(userData));
    setIsLoading(false);
  }, []);

  const signup = useCallback(async (name: string, email: string, _password: string, _role: UserRole) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    if (MOCK_USERS[email.toLowerCase()]) {
      setIsLoading(false);
      throw new Error("An account with this email already exists");
    }
    setPendingVerification(email);
    setIsLoading(false);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("erp_user");
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, signup, logout, pendingVerification, setPendingVerification }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
