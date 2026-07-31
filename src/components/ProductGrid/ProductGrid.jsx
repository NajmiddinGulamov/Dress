import React from 'react';
import ProductCard from '../ProductCard/ProductCard';
import Skeleton from '../UI/Skeleton';
import './ProductGrid.css';

const ProductGrid = ({ products, isLoading }) => {
  if (isLoading) {
    return (
      <div className="product-grid">
        {[...Array(6)].map((_, index) => (
          <div key={index} className="skeleton-card">
            <Skeleton height="350px" className="mb-sm" />
            <Skeleton width="40%" height="15px" className="mb-xs" />
            <Skeleton width="80%" height="20px" className="mb-xs" />
            <Skeleton width="30%" height="15px" />
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="empty-grid-state animate-fade-in">
        <h4 className="empty-title">No Products Found</h4>
        <p className="empty-text">
          We couldn't find any fashion items matching your criteria. Try adjusting your filters or category selections.
        </p>
      </div>
    );
  }

  return (
    <div className="product-grid animate-fade-in">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
