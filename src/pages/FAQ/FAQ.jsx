import React, { useState, useEffect } from 'react';
import './FAQ.css';

const FAQ = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const FAQ_DATA = [
    {
      q: "Are VALENTINA items authentically authenticated?",
      a: "Yes. Every single item dispatched from our workshops contains a certified micro-hologram security thread inside its lining or back plate, proving its authenticity. You can verify your serial number inside the concierge portal."
    },
    {
      q: "What is your complimentary shipping policy?",
      a: "We offer complimentary express shipping worldwide via air courier on all purchases totaling over $1500. Orders below this limit incur a flat shipping and handling charge of $50."
    },
    {
      q: "How do I return my purchase?",
      a: "We offer a complimentary return pickup service. If you are not fully satisfied, you can initiate a returns request inside your Order History within 30 days of delivery. Our courier partner will pick up the parcel directly from your address."
    },
    {
      q: "Which payment methods are accepted?",
      a: "We accept Visa, Mastercard, American Express, Apple Pay, and secure wire transfers for high-end jewelry orders."
    },
    {
      q: "Where are your garments manufactured?",
      a: "Our mulberry silk collections are tailored in Lyon, France. Our tailored blazers and Saffiano leather bags are hand-stitched in Florence, Italy. Every partner atelier aligns with rigorous fair-work and eco-sustainable audits."
    }
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleIndex = (idx) => {
    setActiveIndex(prev => prev === idx ? null : idx);
  };

  return (
    <div className="faq-page container animate-fade-in">
      <div className="faq-header text-center">
        <span className="section-subtitle">Support Desk</span>
        <h1 className="faq-heading">Frequently Asked Questions</h1>
      </div>

      <div className="faq-accordion-list">
        {FAQ_DATA.map((item, idx) => (
          <div key={idx} className="faq-item-block">
            <button 
              onClick={() => toggleIndex(idx)} 
              className={`faq-question-header ${activeIndex === idx ? 'active' : ''}`}
            >
              <span>{item.q}</span>
              <span className="faq-toggle-ico">{activeIndex === idx ? '—' : '+'}</span>
            </button>
            {activeIndex === idx && (
              <div className="faq-answer-body animate-fade-in">
                <p>{item.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
