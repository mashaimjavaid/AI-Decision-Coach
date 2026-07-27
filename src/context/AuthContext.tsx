import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types';

interface AuthContextType {
  user: UserProfile | null;
  isLoggedIn: boolean;
  login: (email: string, password?: string) => Promise<boolean>;
  register: (name: string, email: string, password?: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updatedData: Partial<UserProfile>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'ai_decision_coach_user';

const defaultUser: UserProfile = {
  uid: 'usr_alex_492',
  name: 'Alex Johnson',
  email: 'alex.johnson@corporate.com',
  title: 'Strategic Decision Lead',
  phone: '+1 (555) 012-3456',
  location: 'San Francisco, CA',
  memberSince: 'Jan 2024',
  plan: 'PREMIUM PLAN',
  avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : defaultUser; // Start logged in by default or with default user
    } catch {
      return defaultUser;
    }
  });

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return !!user;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      setIsLoggedIn(true);
    } else {
      localStorage.removeItem(STORAGE_KEY);
      setIsLoggedIn(false);
    }
  }, [user]);

  const login = async (email: string): Promise<boolean> => {
    // Simulate login
    const nameFromEmail = email.split('@')[0].replace('.', ' ');
    const formattedName = nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);
    const newUser: UserProfile = {
      ...defaultUser,
      email: email,
      name: formattedName || 'Alex Johnson',
    };
    setUser(newUser);
    return true;
  };

  const register = async (name: string, email: string): Promise<boolean> => {
    const newUser: UserProfile = {
      ...defaultUser,
      uid: `usr_${Date.now()}`,
      name: name,
      email: email,
      memberSince: 'Just now',
    };
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  const updateProfile = (updatedData: Partial<UserProfile>) => {
    if (user) {
      setUser({ ...user, ...updatedData });
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
