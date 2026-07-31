import React, { useState, useContext, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
import { Search, ShoppingBag, Heart, User, Sun, Moon, Menu, X, LogOut, ChevronDown } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import Navbar from '../Navbar/Navbar';
import './Header.css';

const Header = () => {
  const { 
    theme, 
    toggleTheme, 
    user, 
    logoutUser, 
    getCartCount, 
    wishlist 
  } = useContext(ShopContext);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef(null);

  // Scroll effect for header sticky state styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  // Live search suggestions handler
  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const filtered = PRODUCTS.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleSuggestionClick = (prodId) => {
    navigate(`/product/${prodId}`);
    setSearchOpen(false);
    setSearchQuery('');
  };

  return (
    <>
      <header className={`header-wrapper ${isScrolled ? 'scrolled' : ''}`}>
        {/* Top Promo Bar */}
        <div className="promo-bar">
          <p className="promo-text">
            Complimentary Shipping on Orders Over $1500 | Apply Code: <span className="promo-code">VIPLUXE</span>
          </p>
        </div>

        {/* Main Brand Header */}
        <div className="main-header">
          <div className="container header-container">
            {/* Mobile Menu Icon */}
            <button 
              className="btn-icon mobile-menu-toggle hide-desktop" 
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={22} />
            </button>

            {/* Brand Logo */}
            <Link to="/" className="brand-logo">
              VALENTINA
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="desktop-nav hide-tablet">
              <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
              <Link to="/shop" className={location.pathname === '/shop' ? 'active' : ''}>Shop</Link>
              <Link to="/categories" className={location.pathname === '/categories' ? 'active' : ''}>Categories</Link>
              <Link to="/new-arrivals" className={location.pathname === '/new-arrivals' ? 'active' : ''}>New Arrivals</Link>
              <Link to="/best-sellers" className={location.pathname === '/best-sellers' ? 'active' : ''}>Best Sellers</Link>
              <Link to="/sale" className={location.pathname === '/sale' ? 'active' : ''}>Sale</Link>
              <Link to="/blog" className={location.pathname === '/blog' ? 'active' : ''}>Journal</Link>
            </nav>

            {/* Header Right Actions */}
            <div className="header-actions">
              {/* Theme Toggle */}
              <button 
                className="btn-icon theme-toggle" 
                onClick={toggleTheme} 
                aria-label="Toggle visual theme"
              >
                {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
              </button>

              {/* Search Toggle */}
              <button 
                className="btn-icon search-toggle" 
                onClick={() => setSearchOpen(true)} 
                aria-label="Search products"
              >
                <Search size={18} />
              </button>

              {/* User Dropdown */}
              <div className="user-profile-menu" ref={dropdownRef}>
                {user ? (
                  <>
                    <button 
                      className="profile-btn" 
                      onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                    >
                      <img src={user.avatar} alt={user.name} className="user-avatar" />
                      <span className="user-name hide-tablet">{user.name.split(' ')[0]}</span>
                      <ChevronDown size={14} className="chevron-icon" />
                    </button>
                    {profileDropdownOpen && (
                      <div className="profile-dropdown-content animate-scale-up">
                        <div className="dropdown-user-info">
                          <h6>{user.name}</h6>
                          <p>{user.role}</p>
                        </div>
                        <hr className="dropdown-divider" />
                        <Link to="/profile" onClick={() => setProfileDropdownOpen(false)}>My Account</Link>
                        <Link to="/orders" onClick={() => setProfileDropdownOpen(false)}>Order History</Link>
                        <Link to="/wishlist" onClick={() => setProfileDropdownOpen(false)}>My Wishlist</Link>
                        <hr className="dropdown-divider" />
                        <button onClick={() => { logoutUser(); setProfileDropdownOpen(false); }} className="logout-btn">
                          <LogOut size={14} /> Log Out
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <Link to="/login" className="btn-icon" aria-label="Sign in account">
                    <User size={18} />
                  </Link>
                )}
              </div>

              {/* Wishlist Link */}
              <Link to="/wishlist" className="btn-icon wishlist-link" aria-label="View wishlist">
                <Heart size={18} />
                {wishlist.length > 0 && <span className="action-badge">{wishlist.length}</span>}
              </Link>

              {/* Cart Link */}
              <Link to="/cart" className="btn-icon cart-link" aria-label="View shopping bag">
                <ShoppingBag size={18} />
                {getCartCount() > 0 && <span className="action-badge">{getCartCount()}</span>}
              </Link>
            </div>
          </div>
        </div>

        {/* Secondary Category Navbar */}
        <Navbar />
      </header>

      {/* Sliding Search Overlay Panel */}
      {searchOpen && (
        <div className="search-overlay-wrapper">
          <div className="search-overlay-backdrop" onClick={() => setSearchOpen(false)}></div>
          <div className="search-overlay-content animate-slide-down">
            <div className="container search-bar-container">
              <form onSubmit={handleSearchSubmit} className="search-form">
                <Search size={22} className="search-input-icon" />
                <input 
                  type="text" 
                  placeholder="Search for dresses, blazers, jewelry, premium brands..." 
                  className="search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                <button 
                  type="button" 
                  className="btn-icon search-close-btn" 
                  onClick={() => setSearchOpen(false)}
                >
                  <X size={22} />
                </button>
              </form>

              {suggestions.length > 0 && (
                <div className="search-suggestions-dropdown">
                  <span className="suggestion-title">SUGGESTIONS FOR YOU</span>
                  <ul className="suggestions-list">
                    {suggestions.map(prod => (
                      <li key={prod.id} className="suggestion-item" onClick={() => handleSuggestionClick(prod.id)}>
                        <img src={prod.images[0]} alt={prod.name} className="suggestion-img" />
                        <div className="suggestion-details">
                          <span className="suggestion-brand">{prod.brand}</span>
                          <span className="suggestion-name">{prod.name}</span>
                        </div>
                        <span className="suggestion-price">${prod.discountPrice || prod.price}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {searchQuery.trim().length > 1 && suggestions.length === 0 && (
                <div className="search-suggestions-empty">
                  <p>No products found matching "{searchQuery}"</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="mobile-menu-wrapper">
          <div className="mobile-menu-content animate-slide-right">
            <div className="mobile-menu-header">
              <span className="brand-logo">VALENTINA</span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button 
                  className="btn-icon theme-toggle-mobile" 
                  onClick={toggleTheme} 
                  aria-label="Toggle visual theme"
                >
                  {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                </button>
                <button className="btn-icon" onClick={() => setMobileMenuOpen(false)}>
                  <X size={20} />
                </button>
              </div>
            </div>
            <nav className="mobile-menu-links">
              <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link to="/shop" onClick={() => setMobileMenuOpen(false)}>Shop</Link>
              <Link to="/categories" onClick={() => setMobileMenuOpen(false)}>Categories</Link>
              <Link to="/new-arrivals" onClick={() => setMobileMenuOpen(false)}>New Arrivals</Link>
              <Link to="/best-sellers" onClick={() => setMobileMenuOpen(false)}>Best Sellers</Link>
              <Link to="/sale" onClick={() => setMobileMenuOpen(false)}>Sale</Link>
              <Link to="/blog" onClick={() => setMobileMenuOpen(false)}>Journal</Link>
              <Link to="/about" onClick={() => setMobileMenuOpen(false)}>About Us</Link>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact Us</Link>
              <Link to="/faq" onClick={() => setMobileMenuOpen(false)}>FAQ</Link>
            </nav>
            {user ? (
              <div className="mobile-menu-footer">
                <div className="user-profile-menu">
                  <img src={user.avatar} alt={user.name} className="user-avatar" />
                  <div className="user-info">
                    <h6>{user.name}</h6>
                    <p>{user.role}</p>
                  </div>
                </div>
                <button onClick={() => { logoutUser(); setMobileMenuOpen(false); }} className="btn btn-secondary mobile-logout-btn">
                  <LogOut size={16} /> Log Out
                </button>
              </div>
            ) : (
              <div className="mobile-menu-footer">
                <Link to="/login" className="btn btn-primary" onClick={() => setMobileMenuOpen(false)}>Sign In</Link>
                <Link to="/register" className="btn btn-secondary" onClick={() => setMobileMenuOpen(false)}>Create Account</Link>
              </div>
            )}
          </div>
          <div className="mobile-menu-backdrop" onClick={() => setMobileMenuOpen(false)}></div>
        </div>
      )}
    </>
  );
};

export default Header;
