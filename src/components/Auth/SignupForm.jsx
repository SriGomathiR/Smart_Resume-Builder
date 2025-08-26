import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';

const SignupForm = ({ onSuccess, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const { signup } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name || formData.name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters long';
    }
    
    if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    if (!formData.password || formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters long';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    
    setTimeout(async () => {
      const result = await signup(formData.name, formData.email, formData.password);
      
      if (result.success) {
        setShowSuccess(true);
        setTimeout(() => {
          onSuccess();
        }, 2000);
      } else {
        setErrors({ email: result.error });
      }
      
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="auth-form">
      <h2 className="form-title">Create Account</h2>
      <p className="form-subtitle">Join thousands of professionals</p>
      
      {showSuccess && (
        <div className="success-message">
          Account created successfully! Setting up your workspace...
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder=" "
            className={errors.name ? 'error' : ''}
            required
          />
          <label>Full Name</label>
          {errors.name && <div className="error-message">{errors.name}</div>}
        </div>
        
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
          <div className="password-requirements">Must be at least 6 characters long</div>
          {errors.password && <div className="error-message">{errors.password}</div>}
        </div>
        
        <button type="submit" className="auth-btn" disabled={loading}>
          {loading ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>
      
      <div className="switch-text">
        Already have an account? 
        <span className="switch-link" onClick={onSwitchToLogin}>Sign in here</span>
      </div>
    </div>
  );
};

export default SignupForm;