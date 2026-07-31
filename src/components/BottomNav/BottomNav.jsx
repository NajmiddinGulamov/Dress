import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Search, Heart, ShoppingBag, User } from 'lucide-react';
import { ShopContext } from '../../context/ShopContext';
import './BottomNav.css';

const BottomNav = () => {
  const { getCartCount, wishlist } = useContext(ShopContext);
  const cartCount = getCartCount();
  const wishlistCount = wishlist.length;

  return (
    <div className="bottom-nav-bar hide-desktop">
      <NavLink to="/" className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}>
        <Home size={20} className="bottom-nav-icon" />
        <span className="bottom-nav-label">Home</span>
      </NavLink>

      <NavLink to="/shop" className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}>
        <Search size={20} className="bottom-nav-icon" />
        <span className="bottom-nav-label">Shop</span>
      </NavLink>

      <NavLink to="/wishlist" className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}>
        <div className="bottom-nav-icon-wrapper">
          <Heart size={20} className="bottom-nav-icon" />
          {wishlistCount > 0 && <span className="bottom-nav-badge">{wishlistCount}</span>}
        </div>
        <span className="bottom-nav-label">Wishlist</span>
      </NavLink>

      <NavLink to="/cart" className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}>
        <div className="bottom-nav-icon-wrapper">
          <ShoppingBag size={20} className="bottom-nav-icon" />
          {cartCount > 0 && <span className="bottom-nav-badge">{cartCount}</span>}
        </div>
        <span className="bottom-nav-label">Cart</span>
      </NavLink>

      <NavLink to="/profile" className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}>
        <User size={20} className="bottom-nav-icon" />
        <span className="bottom-nav-label">Profile</span>
      </NavLink>
    </div>
  );
};

export default BottomNav;
