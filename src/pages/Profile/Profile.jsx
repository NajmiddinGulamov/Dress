import React, { useContext, useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
import { User, Mail, Calendar, Award, ShoppingBag, Heart, LogOut } from 'lucide-react';
import './Profile.css';

const Profile = () => {
  const { user, updateProfile, logoutUser } = useContext(ShopContext);
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!user) {
      navigate('/login');
    } else {
      setName(user.name);
      setEmail(user.email);
      setPhone(user.phone || '');
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleUpdate = (e) => {
    e.preventDefault();
    updateProfile({ name, email, phone });
  };

  return (
    <div className="profile-page container animate-fade-in">
      <div className="profile-header text-center">
        <span className="section-subtitle">Dashboard</span>
        <h1 className="profile-heading">My Account</h1>
      </div>

      <div className="profile-layout">
        {/* Left Side: Avatar Card */}
        <aside className="profile-card">
          <div className="profile-card-top">
            <img src={user.avatar} alt={user.name} className="profile-card-avatar" />
            <h3 className="profile-card-name">{user.name}</h3>
            <span className="profile-card-role">
              <Award size={14} /> {user.role}
            </span>
          </div>

          <hr className="divider" />

          <div className="profile-card-details">
            <div className="detail-row">
              <Mail size={16} className="detail-icon" />
              <span>{user.email}</span>
            </div>
            <div className="detail-row">
              <Calendar size={16} className="detail-icon" />
              <span>Joined {user.memberSince}</span>
            </div>
          </div>

          <hr className="divider" />

          {/* Quick links list */}
          <div className="profile-menu-links">
            <Link to="/orders" className="profile-menu-link">
              <ShoppingBag size={16} /> Order History
            </Link>
            <Link to="/wishlist" className="profile-menu-link">
              <Heart size={16} /> My Wishlist
            </Link>
            <button onClick={() => { logoutUser(); navigate('/login'); }} className="profile-menu-link logout">
              <LogOut size={16} /> Log Out
            </button>
          </div>
        </aside>

        {/* Right Side: Account Details Settings */}
        <main className="profile-main-content">
          <div className="profile-settings-box">
            <h3 className="settings-box-title">Personal Settings</h3>
            <form onSubmit={handleUpdate} className="settings-form">
              <div className="form-group">
                <label className="form-label" htmlFor="fullName">Full Name</label>
                <input 
                  type="text" 
                  id="fullName"
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="emailAddress">Email Address</label>
                <input 
                  type="email" 
                  id="emailAddress"
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)} 
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="phoneNumber">Phone Number</label>
                <input 
                  type="tel" 
                  id="phoneNumber"
                  placeholder="+1 (212) 555-0199"
                  value={phone} 
                  onChange={(e) => setPhone(e.target.value)} 
                  className="form-control"
                />
              </div>

              <button type="submit" className="btn btn-primary settings-submit-btn">
                Save Changes
              </button>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Profile;
