import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
import { Mail, Lock, LogIn } from 'lucide-react';
import './Login.css';

const Login = () => {
  const { loginUser, user } = useContext(ShopContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    // If already logged in, redirect to profile page
    if (user) {
      navigate('/profile');
    }
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && password) {
      loginUser(email, password);
      navigate('/profile');
    }
  };

  return (
    <div className="login-page container animate-fade-in">
      <div className="auth-box">
        <LogIn size={28} className="auth-icon" />
        <h1 className="auth-title">Welcome Back</h1>
        <p className="auth-subtitle">Sign in to access your profile, orders, and saved wishlist items.</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group text-left">
            <label className="form-label" htmlFor="email">Email Address</label>
            <div className="auth-input-wrap">
              <Mail size={16} className="input-ico" />
              <input 
                type="email" 
                id="email"
                placeholder="isabella@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-control auth-input"
                required
              />
            </div>
          </div>

          <div className="form-group text-left">
            <label className="form-label" htmlFor="password">Password</label>
            <div className="auth-input-wrap">
              <Lock size={16} className="input-ico" />
              <input 
                type="password" 
                id="password"
                placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-control auth-input"
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary auth-submit-btn">
            Sign In
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Don't have an account? <Link to="/register">Create Account</Link>
          </p>
          <span className="demo-hint">Demo Mode: Any credentials will succeed.</span>
        </div>
      </div>
    </div>
  );
};

export default Login;
