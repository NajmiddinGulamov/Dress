import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
import { User, Mail, Lock, UserPlus } from 'lucide-react';
import '../Login/Login.css'; // Reuse Auth styles
import './Register.css';

const Register = () => {
  const { registerUser, user, showToast } = useContext(ShopContext);
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    if (user) {
      navigate('/profile');
    }
  }, [user, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      showToast('Passwords do not match', 'error');
      return;
    }
    if (name && email && password) {
      registerUser(name, email, password);
      navigate('/profile');
    }
  };

  return (
    <div className="register-page container animate-fade-in">
      <div className="auth-box">
        <UserPlus size={28} className="auth-icon" />
        <h1 className="auth-title">Create Account</h1>
        <p className="auth-subtitle">Register to unlock quick order trackings, boutique coupons, and custom wishlists.</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group text-left">
            <label className="form-label" htmlFor="name">Full Name</label>
            <div className="auth-input-wrap">
              <User size={16} className="input-ico" />
              <input 
                type="text" 
                id="name"
                placeholder="Isabella Bennett" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="form-control auth-input"
                required
              />
            </div>
          </div>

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
                placeholder="Create Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-control auth-input"
                required
              />
            </div>
          </div>

          <div className="form-group text-left">
            <label className="form-label" htmlFor="confirmPassword">Confirm Password</label>
            <div className="auth-input-wrap">
              <Lock size={16} className="input-ico" />
              <input 
                type="password" 
                id="confirmPassword"
                placeholder="Confirm Password" 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="form-control auth-input"
                required
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary auth-submit-btn">
            Register
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Already have an account? <Link to="/login">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
