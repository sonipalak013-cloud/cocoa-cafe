import React, { useState } from 'react';
import './Login.css';
import { authAPI } from '../services/api';

function Login({ onClose, onLogin, showToast }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [mode, setMode] = useState('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (mode === 'register') {
        const response = await authAPI.register(formData.email, formData.password);
        showToast?.('Account created successfully!', 'success');
        onLogin(response.user);
      } else {
        const response = await authAPI.login(formData.email, formData.password);
        showToast?.('Login successful!', 'success');
        onLogin(response.user);
      }
      onClose();
    } catch (err) {
      setError(err.message || 'Authentication failed');
      showToast?.(err.message || 'Authentication failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setMode(mode === 'login' ? 'register' : 'login');
  };

  return (
    <div className="login-overlay" onClick={onClose}>
      <div className="login-container" onClick={(e) => e.stopPropagation()}>
        <div className="login-header">
          <h2>{mode === 'login' ? 'Login to Continue' : 'Create your account'}</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              minLength={6}
              disabled={loading}
            />
          </div>

          {error && <p className="error-message">{error}</p>}

          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Processing...' : (mode === 'login' ? 'Login' : 'Create Account')}
          </button>
          <p className="login-note">
            {mode === 'login' ? 'Welcome back!' : 'Join Cocoa Cafe today'}
          </p>
          {mode === 'login' ? (
            <p className="login-note">
              Don't have an account? <button type="button" className="register-link" onClick={toggleMode}>Register</button>
            </p>
          ) : (
            <p className="login-note">
              Already have an account? <button type="button" className="register-link" onClick={toggleMode}>Login</button>
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Login;
