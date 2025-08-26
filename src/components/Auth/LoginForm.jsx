import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';

const LoginForm = ({ onSuccess, onSwitchToSignup }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.password) {
      newErrors.password = 'Please enter your password';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    
    setTimeout(async () => {
      const result = await login(formData.email, formData.password);
      
      if (result.success) {
        setShowSuccess(true);
        setTimeout(() => {
          onSuccess();
        }, 2000);
      } else {
        setErrors({ password: result.error });
      }
      
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="auth-form">
      <h2 className="form-title">Welcome Back!</h2>
      <p className="form-subtitle">Sign in to continue building amazing resumes</p>
      
      {showSuccess && (
        <div className="success-message">
          Login successful! Loading your workspace...
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder=" "
            className={errors.email ? 'error' : ''}
            required
          />
          <label>Email Address</label>
          {errors.email && <div className="error-message">{errors.email}</div>}
        </div>
        
        <div className="form-group">
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder=" "
            className={errors.password ? 'error' : ''}
            required
          />
          <label>Password</label>
          {errors.password && <div className="error-message">{errors.password}</div>}
        </div>
        
        <button type="submit" className="auth-btn" disabled={loading}>
          {loading ? 'Signing In...' : 'Sign In'}
        </button>
      </form>
      
      <div className="switch-text">
        Don't have an account? 
        <span className="switch-link" onClick={onSwitchToSignup}>Sign up here</span>
      </div>
    </div>
  );
};

export default LoginForm;