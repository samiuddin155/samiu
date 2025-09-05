import React, { createContext, useContext, useState, ReactNode, useEffect, useRef } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import LoadingScreen from './LoadingScreen';

interface AuthContextType {
  isAuthenticated: boolean;
  login: (email: string, password: string, token?: string, userData?: any) => Promise<boolean>;
  logout: () => void;
  user: any | null;
  token: string | null;
  resetSessionTimer: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<any | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const sessionTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  // Session timeout after 30 minutes of inactivity
  const SESSION_TIMEOUT = 30 * 60 * 1000;

  // Check for existing authentication on app start
  useEffect(() => {
    checkAuthState();
  }, []);

  // Set up session timeout when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      resetSessionTimer();
    } else {
      clearSessionTimeout();
    }
  }, [isAuthenticated]);

  const clearSessionTimeout = () => {
    if (sessionTimeoutRef.current) {
      clearTimeout(sessionTimeoutRef.current);
      sessionTimeoutRef.current = null;
    }
  };

  const resetSessionTimer = () => {
    clearSessionTimeout();
    if (isAuthenticated) {
      sessionTimeoutRef.current = setTimeout(() => {
        console.log('Session expired due to inactivity');
        logout();
      }, SESSION_TIMEOUT);
    }
  };

  const checkAuthState = async () => {
    try {
      const userData = await AsyncStorage.getItem('user');
      const storedToken = await AsyncStorage.getItem('token');
      
      if (userData && storedToken) {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setToken(storedToken);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.log('Error checking auth state:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string, token?: string, userData?: any): Promise<boolean> => {
    console.log('Attempting login with email:', email);
    
    if (email.trim() && password.trim()) {
      try {
        // Use real user data if provided, otherwise create mock data
        const user = userData || {
          id: '1',
          email: email,
          fullName: 'John Doe',
          memberId: 'MLM001',
          level: 'Gold',
          status: 'Active',
          lastLogin: new Date().toISOString()
        };

        // Store user data and token
        await AsyncStorage.setItem('user', JSON.stringify(user));
        if (token) {
          await AsyncStorage.setItem('token', token);
          setToken(token);
        }
        
        setUser(user);
        setIsAuthenticated(true);
        console.log('Login successful, user authenticated');
        return true;
      } catch (error) {
        console.log('Error saving user data:', error);
        return false;
      }
    }
    console.log('Login failed: invalid credentials');
    return false;
  };

  const logout = async () => {
    console.log('Logging out user');
    try {
      await AsyncStorage.removeItem('user');
      await AsyncStorage.removeItem('token');
      console.log('User data and token removed from storage');
    } catch (error) {
      console.log('Error removing user data:', error);
    }
    clearSessionTimeout();
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
    console.log('User logged out successfully');
  };

  const value = {
    isAuthenticated,
    login,
    logout,
    user,
    token,
    resetSessionTimer
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
