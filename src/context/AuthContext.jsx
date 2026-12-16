import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getStoredUser, setStoredUser, removeStoredUser } from '../utils/storage';
import { useToast } from './ToastContext';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => getStoredUser());
  const { addToast } = useToast();

  useEffect(() => {
    if (user) {
      setStoredUser(user);
    } else {
      removeStoredUser();
    }
  }, [user]);

  const login = useCallback(async (email, _password) => {
    // Simulate authentication network latency
    await new Promise((resolve) => setTimeout(resolve, 600));

    // Standard demo users & generic login
    let displayName = 'Traveler';
    if (email.toLowerCase().includes('alex')) displayName = 'Alex Morgan';
    else if (email.toLowerCase().includes('sophia')) displayName = 'Sophia Chen';
    else if (email.includes('@')) {
      const prefix = email.split('@')[0];
      displayName = prefix.charAt(0).toUpperCase() + prefix.slice(1);
    }

    const userData = {
      name: displayName,
      email: email.trim().toLowerCase(),
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      joinedDate: 'Just now'
    };

    setUser(userData);
    addToast(`Welcome back, ${userData.name}!`, 'success');
    return userData;
  }, [addToast]);

  const signup = useCallback(async (name, email, _password) => {
    await new Promise((resolve) => setTimeout(resolve, 600));

    const userData = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      joinedDate: 'New Member'
    };

    setUser(userData);
    addToast(`Account created! Welcome to StayScape, ${userData.name}!`, 'success');
    return userData;
  }, [addToast]);

  const logout = useCallback(() => {
    setUser(null);
    addToast('You have been signed out.', 'info');
  }, [addToast]);

  const updateProfile = useCallback((data) => {
    setUser((prev) => {
      const updated = { ...prev, ...data };
      addToast('Profile updated successfully', 'success');
      return updated;
    });
  }, [addToast]);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
        updateProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

