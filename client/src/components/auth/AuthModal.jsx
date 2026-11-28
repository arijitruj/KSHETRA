import React, { useState } from 'react';
import { X, Lock, Mail, User as UserIcon, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './AuthModal.css';

const AuthModal = ({ isOpen, onClose }) => {
  const { login, register, loading, error } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [localError, setLocalError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLocalError('');

    if (isRegister) {
      if (!name || !email || !password) {
        setLocalError('Please fill in all fields');
        return;
      }
      const res = await register(name, email, password);
      if (res.success) {
        onClose();
      }
    } else {
      if (!email || !password) {
        setLocalError('Please enter both email and password');
        return;
      }
      const res = await login(email, password);
      if (res.success) {
        onClose();
      }
    }
  };

  const handleDemoLogin = async () => {
    setLocalError('');
    const res = await login('traveler@kshetra.in', 'Traveler@123');
    if (res.success) {
      onClose();
    }
  };

  return (
    <div className="auth-modal-overlay" onClick={onClose}>
      <div className="auth-modal" onClick={(e) => e.stopPropagation()}>
        <button className="auth-close-btn" onClick={onClose}>
          <X size={20} />
        </button>

        <div className="auth-header">
          <span className="badge badge-terracotta">Kshetra Traveler Portal</span>
          <h3 className="auth-title">
            {isRegister ? 'Begin Your Journey' : 'Welcome Back'}
          </h3>
          <p className="auth-subtitle">
            Save custom itineraries, bookmark heritage destinations, and access optimized routes.
          </p>
        </div>

        {/* Demo Login Quick Access Button */}
        <div className="demo-login-box">
          <div className="demo-login-text">
            <strong>Viva & Evaluator Demo Access</strong>
            <span>Pre-seeded with national travel journeys</span>
          </div>
          <button
            type="button"
            className="demo-btn"
            onClick={handleDemoLogin}
            disabled={loading}
          >
            <Sparkles size={15} />
            <span>Instant Demo Login</span>
          </button>
        </div>

        <div className="auth-divider">
          <span>or continue with email</span>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="auth-form">
          {(error || localError) && (
            <div className="auth-error-banner">
              {error || localError}
            </div>
          )}

          {isRegister && (
            <div className="form-group">
              <label>Full Name</label>
              <div className="input-wrapper">
                <UserIcon size={16} className="input-icon" />
                <input
                  type="text"
                  placeholder="e.g. Adarsh Sen"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <div className="input-wrapper">
              <Mail size={16} className="input-icon" />
              <input
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-wrapper">
              <Lock size={16} className="input-icon" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="btn-primary auth-submit-btn"
            disabled={loading}
          >
            {loading
              ? 'Authenticating...'
              : isRegister
              ? 'Create Traveler Account'
              : 'Sign In to Kshetra'}
          </button>
        </form>

        <div className="auth-footer">
          {isRegister ? (
            <p>
              Already have an account?{' '}
              <button
                type="button"
                className="auth-switch-btn"
                onClick={() => {
                  setIsRegister(false);
                  setLocalError('');
                }}
              >
                Sign In
              </button>
            </p>
          ) : (
            <p>
              New to Kshetra?{' '}
              <button
                type="button"
                className="auth-switch-btn"
                onClick={() => {
                  setIsRegister(true);
                  setLocalError('');
                }}
              >
                Create Account
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthModal;

