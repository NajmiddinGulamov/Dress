import React, { useState, useEffect, useContext } from 'react';
import { ShopContext } from '../../context/ShopContext';
import { Mail, Phone, MapPin, Clock, Check } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const { showToast } = useContext(ShopContext);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      showToast('Thank you for contacting VALENTINA concierge. We will reply shortly.', 'success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }
  };

  return (
    <div className="contact-page container animate-fade-in">
      <div className="contact-header text-center">
        <span className="section-subtitle">Concierge Desk</span>
        <h1 className="contact-heading">Contact Boutique</h1>
      </div>

      <div className="contact-grid">
        {/* Left Side: Boutique Info */}
        <div className="contact-info-panel">
          <h3 className="panel-title font-light">Get in Touch</h3>
          <p className="panel-intro">
            Have questions regarding boutique collections, sizing assistance, or custom tailoring? Our concierge team is available to assist you.
          </p>

          <ul className="info-list-details">
            <li>
              <MapPin size={20} className="info-icon" />
              <div>
                <h5>Boutique Location</h5>
                <p>742 Fifth Avenue, New York, NY 10019</p>
              </div>
            </li>
            <li>
              <Phone size={20} className="info-icon" />
              <div>
                <h5>Call Concierge</h5>
                <p>+1 (212) 555-8800 &bull; Toll-Free</p>
              </div>
            </li>
            <li>
              <Mail size={20} className="info-icon" />
              <div>
                <h5>Email Enquiries</h5>
                <p>concierge@valentina.com</p>
              </div>
            </li>
            <li>
              <Clock size={20} className="info-icon" />
              <div>
                <h5>Boutique Hours</h5>
                <p>Mon - Sat: 10:00 AM - 8:00 PM<br />Sun: 12:00 PM - 6:00 PM EST</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Right Side: Message Form */}
        <div className="contact-form-panel">
          <h3 className="panel-title font-light">Send a Message</h3>
          {submitted ? (
            <div className="contact-success-box text-center animate-scale-up">
              <div className="success-icon-wrap">
                <Check size={24} />
              </div>
              <h4>Message Dispatched</h4>
              <p>Your enquiry has been successfully logged. Our boutique concierge will respond within 12 business hours.</p>
              <button onClick={() => setSubmitted(false)} className="btn btn-secondary mt-md">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form-box">
              <div className="form-group">
                <label className="form-label" htmlFor="name">Your Name</label>
                <input 
                  type="text" 
                  id="name"
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  className="form-control" 
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email"
                  name="email" 
                  value={formData.email} 
                  onChange={handleChange} 
                  className="form-control" 
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject</label>
                <input 
                  type="text" 
                  id="subject"
                  name="subject" 
                  value={formData.subject} 
                  onChange={handleChange} 
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Your Message</label>
                <textarea 
                  id="message"
                  name="message" 
                  value={formData.message} 
                  onChange={handleChange} 
                  className="form-control text-area" 
                  rows="5"
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary contact-submit">
                Submit Enquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
