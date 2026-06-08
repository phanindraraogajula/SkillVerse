import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authAPI, getToken, setToken, removeToken } from '../services/api';

interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  userType: 'worker' | 'customer' | 'admin';
  photo?: string;
  isVerified: boolean;
  skill?: string;
  skills?: string[];
  hourlyRate?: number;
  rating?: number;
  availability?: string;
  bio?: string;
  location?: any;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (payload: {
    name: string;
    phone: string;
    email?: string;
    password: string;
    userType: 'worker' | 'customer';
  }) => Promise<void>;
  sendOTP: (phone: string) => Promise<{ otp?: string }>;
  verifyOTP: (phone: string, otp: string, name?: string, userType?: string) => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setTokenState] = useState<string | null>(getToken());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const savedToken = getToken();
      if (savedToken) {
        try {
          const res = await authAPI.me();
          setUser(res.user);
          setTokenState(savedToken);
        } catch {
          removeToken();
          setTokenState(null);
        }
      }
      setLoading(false);
    };
    init();
  }, []);

  const login = async (email: string, password: string) => {
    const res = await authAPI.login({ email, password });
    setToken(res.token);
    setTokenState(res.token);
    setUser(res.user);
  };

  const register = async (payload: {
    name: string;
    phone: string;
    email?: string;
    password: string;
    userType: 'worker' | 'customer';
  }) => {
    const res = await authAPI.register(payload);
    setToken(res.token);
    setTokenState(res.token);
    setUser(res.user);
  };

  const sendOTP = async (phone: string) => {
    const res = await authAPI.sendOTP(phone);
    return { otp: res.otp };
  };

  const verifyOTP = async (phone: string, otp: string, name?: string, userType?: string) => {
    const res = await authAPI.verifyOTP({ phone, otp, name, userType });
    setToken(res.token);
    setTokenState(res.token);
    setUser(res.user);
  };

  const logout = () => {
    removeToken();
    setTokenState(null);
    setUser(null);
  };

  const updateUser = (data: Partial<User>) => {
    setUser((prev) => prev ? { ...prev, ...data } : prev);
  };

  return (
    <AuthContext.Provider value={{
      user, token, loading,
      login, register, sendOTP, verifyOTP, logout, updateUser,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}