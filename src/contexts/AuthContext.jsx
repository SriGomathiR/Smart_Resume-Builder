import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = localStorage.getItem('currentUser');
    if (user) {
      setCurrentUser(JSON.parse(user));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const existingUsers = JSON.parse(localStorage.getItem('resumeBuilderUsers') || '[]');
    const user = existingUsers.find(user => user.email === email && user.password === password);
    
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      setCurrentUser(user);
      return { success: true };
    } else {
      return { success: false, error: 'Invalid email or password' };
    }
  };

  const signup = async (name, email, password) => {
    const existingUsers = JSON.parse(localStorage.getItem('resumeBuilderUsers') || '[]');
    const userExists = existingUsers.find(user => user.email === email);
    
    if (userExists) {
      return { success: false, error: 'An account with this email already exists' };
    }
    
    const userData = {
      id: Date.now().toString(),
      name,
      email,
      password,
      createdAt: new Date().toISOString()
    };
    
    existingUsers.push(userData);
    localStorage.setItem('resumeBuilderUsers', JSON.stringify(existingUsers));
    localStorage.setItem('currentUser', JSON.stringify(userData));
    setCurrentUser(userData);
    
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
  };

  const value = {
    currentUser,
    login,
    signup,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};