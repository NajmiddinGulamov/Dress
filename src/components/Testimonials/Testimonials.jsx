import React from 'react';
import { REVIEWS } from '../../data/products';
import { Star, Quote } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <div className="container testimonials-container">
        <div className="testimonials-header text-center">
          <span className="section-subtitle">Customer Voices</span>
          <h2 className="testimonials-heading">What Our Patrons Say</h2>
        </div>

        <div className="testimonials-grid">
          {REVIEWS.map((review) => (
            <div key={review.id} className="testimonial-card animate-fade-in">
              <Quote className="quote-icon" size={28} />
              
              <div className="review-stars">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="var(--primary)" color="var(--primary)" />
                ))}
              </div>

              <p className="testimonial-comment">"{review.comment}"</p>

              <div className="testimonial-author">
                <img src={review.avatar} alt={review.name} className="author-avatar" />
                <div className="author-details">
                  <h4 className="author-name">{review.name}</h4>
                  <span className="author-role">{review.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
