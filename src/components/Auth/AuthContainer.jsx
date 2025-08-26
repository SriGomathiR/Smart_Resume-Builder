import React, { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';
import DemoSection from './DemoSection';

const AuthContainer = ({ onSuccess }) => {
  const [currentForm, setCurrentForm] = useState('login');
  const { isDarkTheme } = useTheme();

  const switchToSignup = () => setCurrentForm('signup');
  const switchToLogin = () => setCurrentForm('login');

  return (
    <div className={`auth-container ${isDarkTheme ? 'dark-theme' : ''}`}>
      <DemoSection />
      <div className={`auth-section ${isDarkTheme ? 'dark-theme' : ''}`}>
        <div className="form-container">
          <div className="form-wrapper">
            {currentForm === 'login' ? (
              <LoginForm 
                onSuccess={onSuccess}
                onSwitchToSignup={switchToSignup}
              />
            ) : (
              <SignupForm 
                onSuccess={onSuccess}
                onSwitchToLogin={switchToLogin}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthContainer;