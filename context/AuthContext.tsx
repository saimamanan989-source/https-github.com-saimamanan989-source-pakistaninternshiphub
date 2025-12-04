import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { GOOGLE_CLIENT_ID } from '../constants';

interface AuthContextType {
  user: User | null;
  login: (email: string, name: string) => void;
  loginWithGoogle: () => void;
  loginWithFacebook: () => void;
  loginWithInstagram: () => void;
  signup: (email: string, name: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize state synchronously from localStorage to ensure persistence across refreshes.
  const [user, setUser] = useState<User | null>(() => {
    try {
      const storedUser = localStorage.getItem('user');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      console.error("Failed to parse user from local storage", error);
      return null;
    }
  });

  // Handle Real Google Login via One Tap or Button if Client ID is present
  useEffect(() => {
    if (GOOGLE_CLIENT_ID && window.google) {
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: (response: any) => {
          try {
            const base64Url = response.credential.split('.')[1];
            const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
            const jsonPayload = decodeURIComponent(window.atob(base64).split('').map(function(c) {
                return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
            }).join(''));
            
            const payload = JSON.parse(jsonPayload);
            
            const googleUser = {
              email: payload.email,
              name: payload.name
            };
            
            setUser(googleUser);
            localStorage.setItem('user', JSON.stringify(googleUser));
          } catch (e) {
            console.error("Failed to decode Google Credential", e);
          }
        }
      });
    }
  }, [user]);

  const login = (email: string, name: string) => {
    const newUser = { email, name };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
  };

  const loginWithGoogle = () => {
    // Realistic Simulation for Google/Chrome
    const newUser = { 
      email: 'chrome.user@gmail.com', 
      name: 'Google User' 
    };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
  };

  const loginWithFacebook = () => {
    // Realistic Simulation for Facebook
    const newUser = {
      email: 'user@facebook.com',
      name: 'Facebook User'
    };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
  };

  const loginWithInstagram = () => {
    // Realistic Simulation for Instagram
    const newUser = {
      email: 'user@instagram.com',
      name: 'Instagram User'
    };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
  };

  const signup = (email: string, name: string) => {
    login(email, name);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    if (window.google) {
      window.google.accounts.id.disableAutoSelect();
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, loginWithGoogle, loginWithFacebook, loginWithInstagram, signup, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};