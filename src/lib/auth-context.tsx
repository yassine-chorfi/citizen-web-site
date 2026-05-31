import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { apiFetch } from "./api";

export interface Citizen {
  id: number;
  full_name: string;
  cin: string;
  email: string;
  health_identifier?: string;
  birth_date?: string;
  birth_place?: string;
  blood_type?: string;
  phone?: string;
  address?: string;
  status?: string;
}

interface AuthState {
  citizen: Citizen | null;
  loading: boolean;
  login: (email: string, cin: string) => Promise<void>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthState | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [citizen, setCitizen] = useState<Citizen | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    try {
      const data = await apiFetch<{ citizen: Citizen }>("/api/citizen/me");
      setCitizen(data.citizen);
    } catch {
      setCitizen(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void refresh();
  }, []);

  const login = async (email: string, cin: string) => {
    const data = await apiFetch<{ citizen: Citizen }>(
      "/api/citizen/login",
      { method: "POST", body: JSON.stringify({ email, cin }) },
    );
    setCitizen(data.citizen);
  };

  const logout = async () => {
    try {
      await apiFetch("/api/citizen/logout", { method: "POST" });
    } catch {
      // ignore
    }
    setCitizen(null);
  };

  return (
    <AuthContext.Provider value={{ citizen, loading, login, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
