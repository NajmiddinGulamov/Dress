import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock } from 'lucide-react';
import './Banner.css';

const Banner = () => {
  // Limited time offer countdown (simulate 24 hours from render for demo simplicity)
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          clearInterval(timer);
          return { hours: 0, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num) => String(num).padStart(2, '0');

  return (
    <section className="promo-banner-section">
      <div className="promo-banner-grid">
        {/* Left Side: Campaign info & countdown */}
        <div className="promo-banner-left">
          <span className="section-subtitle">Exclusive Offer</span>
          <h2 className="promo-banner-title">Limited Time Sale: 30% Off Golden Luxe</h2>
          <p className="promo-banner-text">
            Elevate your jewelry and accessories drawer. Enjoy an extra 30% off our limited series Elysian Watches and Diamond Link Necklaces using the promo code below at checkout.
          </p>

          <div className="promo-code-box">
            <span>USE CODE:</span>
            <strong className="promo-code-word">VIPLUXE</strong>
          </div>

          {/* Countdown timer */}
          <div className="countdown-wrap">
            <div className="countdown-header">
              <Clock size={16} className="clock-icon" />
              <span>OFFER EXPIRES IN</span>
            </div>
            <div className="timer-slots">
              <div className="timer-slot">
                <span className="timer-num">{formatNumber(timeLeft.hours)}</span>
                <span className="timer-lbl">Hours</span>
              </div>
              <div className="timer-divider">:</div>
              <div className="timer-slot">
                <span className="timer-num">{formatNumber(timeLeft.minutes)}</span>
                <span className="timer-lbl">Mins</span>
              </div>
              <div className="timer-divider">:</div>
              <div className="timer-slot">
                <span className="timer-num">{formatNumber(timeLeft.seconds)}</span>
                <span className="timer-lbl">Secs</span>
              </div>
            </div>
          </div>

          <Link to="/shop?category=jewelry" className="btn btn-primary promo-shop-btn">
            Shop Golden Luxe
          </Link>
        </div>

        {/* Right Side: Visual */}
        <div className="promo-banner-right">
          <img 
            src="https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800&auto=format&fit=crop&q=80" 
            alt="Luxury gold jewelry watch offer" 
            className="promo-banner-img"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};

export default Banner;
