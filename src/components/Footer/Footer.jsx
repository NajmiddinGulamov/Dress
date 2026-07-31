import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const InstagramIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const FacebookIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        {/* Column 1: Brand details */}
        <div className="footer-col brand-col">
          <Link to="/" className="footer-logo">VALENTINA</Link>
          <p className="footer-about">
            A luxury destination dedicated to high fashion, sophisticated silhouettes, and premium materials. Defining modern elegance for the contemporary woman.
          </p>
          <div className="social-links">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Follow us on Instagram">
              <InstagramIcon size={18} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Follow us on Facebook">
              <FacebookIcon size={18} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Follow us on Twitter">
              <TwitterIcon size={18} />
            </a>
          </div>
        </div>

        {/* Column 2: Collections */}
        <div className="footer-col">
          <h5 className="footer-title">Collections</h5>
          <ul className="footer-links">
            <li><Link to="/shop?category=dresses">Dresses & Silk Gowns</Link></li>
            <li><Link to="/shop?category=blazers">Tailored Blazers</Link></li>
            <li><Link to="/shop?category=bags">Saffiano Leather Bags</Link></li>
            <li><Link to="/shop?category=shoes">Stilettos & Heels</Link></li>
            <li><Link to="/shop?category=jewelry">Fine Jewelry & Watches</Link></li>
          </ul>
        </div>

        {/* Column 3: Customer Care */}
        <div className="footer-col">
          <h5 className="footer-title">Customer Care</h5>
          <ul className="footer-links">
            <li><Link to="/about">Our Story</Link></li>
            <li><Link to="/contact">Contact Boutique</Link></li>
            <li><Link to="/faq">Frequently Asked Questions</Link></li>
            <li><Link to="/profile">My Account</Link></li>
            <li><Link to="/orders">Track My Order</Link></li>
          </ul>
        </div>

        {/* Column 4: Boutiques */}
        <div className="footer-col contact-col">
          <h5 className="footer-title">Flagship Boutique</h5>
          <ul className="footer-contact-list">
            <li>
              <MapPin size={16} className="contact-icon" />
              <span>742 Fifth Avenue, New York, NY 10019</span>
            </li>
            <li>
              <Phone size={16} className="contact-icon" />
              <span>+1 (212) 555-8800</span>
            </li>
            <li>
              <Mail size={16} className="contact-icon" />
              <span>concierge@valentina.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-container">
          <p className="copyright">&copy; {new Date().getFullYear()} VALENTINA. All Rights Reserved.</p>
          <div className="payment-icons">
            <span className="payment-badge">Visa</span>
            <span className="payment-badge">Mastercard</span>
            <span className="payment-badge">Amex</span>
            <span className="payment-badge">Apple Pay</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
