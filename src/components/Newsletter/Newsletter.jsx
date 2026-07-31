import React, { useState, useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import { Mail, Check } from 'lucide-react';
import './Newsletter.css';

const Newsletter = () => {
  const { showToast } = useContext(ShopContext);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      setSubmitted(true);
      showToast('Thank you for joining our newsletter list!', 'success');
      setEmail('');
    } else {
      showToast('Please enter a valid email address', 'error');
    }
  };

  return (
    <section className="newsletter-section">
      <div className="container newsletter-container animate-fade-in">
        <div className="newsletter-box">
          <Mail size={32} className="newsletter-mail-icon" />
          <h2 className="newsletter-title">Subscribe to the Journal</h2>
          <p className="newsletter-text">
            Join the VALENTINA circle. Receive early notifications for boutique collections, special seasonal sales, and style journals.
          </p>

          {submitted ? (
            <div className="newsletter-success animate-scale-up">
              <span className="success-badge-wrap">
                <Check size={20} />
              </span>
              <p>You have successfully registered. Welcome to a world of luxury.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="newsletter-form">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="newsletter-input"
                required
                aria-label="Email Address for newsletter"
              />
              <button type="submit" className="btn btn-primary newsletter-submit-btn">
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
