import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './LoginPage.css';

export default function LoginPage() {
  const { login, signup } = useApp();
  const navigate = useNavigate();

  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (mode === 'signup' && !form.name.trim()) {
      errs.name = 'Full name is required.';
    }
    if (!form.email.trim()) {
      errs.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Please enter a valid email.';
    }
    if (!form.password) {
      errs.password = 'Password is required.';
    } else if (form.password.length < 6) {
      errs.password = 'Password must be at least 6 characters.';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 600)); // simulate async

    if (mode === 'login') {
      const result = login(form.email, form.password);
      if (result.success) {
        navigate('/books');
      } else {
        setErrors({ submit: result.error });
      }
    } else {
      const result = signup(form.name, form.email, form.password);
      if (result.success) {
        navigate('/books');
      } else {
        setErrors({ submit: result.error });
      }
    }
    setLoading(false);
  };

  const switchMode = (m) => {
    setMode(m);
    setErrors({});
    setForm({ name: '', email: '', password: '' });
  };

  return (
    <div className="login-page">
      <div className="login-left">
        <div className="login-hero-content">
          <div className="hero-icon">📚</div>
          <h1 className="hero-title">Smart Library</h1>
          <p className="hero-subtitle">
            Your gateway to thousands of books. Discover, borrow, and manage
            your reading journey.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <strong>500+</strong>
              <span>Books</span>
            </div>
            <div className="stat">
              <strong>50+</strong>
              <span>Categories</span>
            </div>
            <div className="stat">
              <strong>1k+</strong>
              <span>Members</span>
            </div>
          </div>
          <div className="demo-hint">
            <p>Try: <strong>arjun@example.com</strong> / password123</p>
            <p>Admin: <strong>admin@library.com</strong> / admin123</p>
          </div>
        </div>
      </div>

      <div className="login-right">
        <div className="login-card">
          <div className="card-header">
            <h2 className="card-title">
              {mode === 'login' ? 'Welcome back' : 'Create account'}
            </h2>
            <p className="card-sub">
              {mode === 'login'
                ? 'Sign in to your library account'
                : 'Join the Smart Library community'}
            </p>
          </div>

          <div className="mode-tabs">
            <button
              className={`mode-tab ${mode === 'login' ? 'active' : ''}`}
              onClick={() => switchMode('login')}
            >
              Sign In
            </button>
            <button
              className={`mode-tab ${mode === 'signup' ? 'active' : ''}`}
              onClick={() => switchMode('signup')}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="login-form" noValidate>
            {mode === 'signup' && (
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Arjun Sharma"
                  value={form.name}
                  onChange={handleChange}
                  className={errors.name ? 'error' : ''}
                />
                {errors.name && <p className="field-error">{errors.name}</p>}
              </div>
            )}

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <p className="field-error">{errors.email}</p>}
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Min. 6 characters"
                value={form.password}
                onChange={handleChange}
                className={errors.password ? 'error' : ''}
              />
              {errors.password && (
                <p className="field-error">{errors.password}</p>
              )}
            </div>

            {errors.submit && (
              <div className="submit-error">{errors.submit}</div>
            )}

            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading
                ? 'Please wait...'
                : mode === 'login'
                ? 'Sign In'
                : 'Create Account'}
            </button>
          </form>

          <p className="switch-hint">
            {mode === 'login' ? "Don't have an account? " : 'Already a member? '}
            <button
              className="switch-link"
              onClick={() => switchMode(mode === 'login' ? 'signup' : 'login')}
            >
              {mode === 'login' ? 'Sign up' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
