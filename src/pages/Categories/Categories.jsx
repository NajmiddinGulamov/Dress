import React, { useEffect } from 'react';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import { CATEGORIES } from '../../data/products';
import './Categories.css';

const Categories = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="categories-page container animate-fade-in">
      <div className="categories-header text-center">
        <span className="section-subtitle">Runway Collections</span>
        <h1 className="categories-heading">The Valentina Vault</h1>
        <p className="categories-intro">
          Explore our collections ranging from French mulberry silk wrap gowns and Italian tailored wool blazers to hand-stitched calfskin leather bags and certified gold link necklaces.
        </p>
      </div>

      <div className="categories-grid-main">
        {CATEGORIES.map((cat) => (
          <CategoryCard key={cat.id} category={cat} />
        ))}
      </div>
    </div>
  );
};

export default Categories;
