import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("learnhub-token");
    if (!token) {
      setLoading(false);
      return;
    }
    api.get("/auth/me")
      .then(({ data }) => setUser(data))
      .catch(() => {
        localStorage.removeItem("learnhub-token");
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const value = useMemo(() => ({
    user,
    loading,
    async signIn(credentials) {
      const { data } = await api.post("/auth/login", credentials);
      localStorage.setItem("learnhub-token", data.token);
      setUser(data.user);
      return data.user;
    },
    async signUp(details) {
      const { data } = await api.post("/auth/register", details);
      localStorage.setItem("learnhub-token", data.token);
      setUser(data.user);
      return data.user;
    },
    signOut() {
      localStorage.removeItem("learnhub-token");
      setUser(null);
    }
  }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
