import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle } from 'lucide-react';
import './NotFound.css';

const NotFound = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="notfound-page container text-center animate-fade-in">
      <div className="notfound-box">
        <HelpCircle size={48} className="notfound-icon" />
        <h1 className="notfound-title font-light">404</h1>
        <h2>Page Not Found</h2>
        <p className="notfound-text">
          We apologize, but the boutique page you are seeking does not exist, has been relocated, or has been archived in our past season runway logs.
        </p>
        <div className="notfound-buttons">
          <Link to="/" className="btn btn-primary">Back to Home</Link>
          <Link to="/shop" className="btn btn-secondary">Explore Boutique</Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
