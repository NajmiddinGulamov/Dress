import React from 'react';
import { Link } from 'react-router-dom';
import './CategoryCard.css';

const CategoryCard = ({ category }) => {
  return (
    <Link to={`/shop?category=${category.id}`} className="category-card animate-fade-in">
      <div className="category-card-img-wrap">
        <img 
          src={category.image} 
          alt={category.name} 
          className="category-card-img" 
          loading="lazy"
        />
        <div className="category-card-overlay"></div>
      </div>
      <div className="category-card-content">
        <h4 className="category-card-title">{category.name}</h4>
        <span className="category-card-count">{category.count} Items</span>
      </div>
    </Link>
  );
};

export default CategoryCard;
