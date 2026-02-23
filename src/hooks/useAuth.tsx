import { useState, createContext, useContext, ReactNode } from "react";
import { isLoggedIn, login as doLogin, logout as doLogout } from "@/store/hrmsStore";

interface AuthContextType {
  loggedIn: boolean;
  login: (u: string, p: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({ loggedIn: false, login: () => false, logout: () => {} });

export function AuthProvider({ children }: { children: ReactNode }) {
  const [loggedIn, setLoggedIn] = useState(isLoggedIn());

  const login = (u: string, p: string) => {
    const ok = doLogin(u, p);
    if (ok) setLoggedIn(true);
    return ok;
  };

  const logout = () => { doLogout(); setLoggedIn(false); };

  return <AuthContext.Provider value={{ loggedIn, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
