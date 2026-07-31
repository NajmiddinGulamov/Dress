import React, { useEffect, useState } from 'react';
import ProductGrid from '../../components/ProductGrid/ProductGrid';
import { PRODUCTS } from '../../data/products';
import './BestSellers.css';

const BestSellers = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => {
      setProducts(PRODUCTS.filter(p => p.isBestseller));
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bestsellers-page container animate-fade-in">
      <div className="collection-header text-center">
        <span className="section-subtitle">Patron Selections</span>
        <h1 className="collection-heading">Best Sellers</h1>
        <p className="collection-intro">
          Our most coveted designs. Highly rated and adored by our patrons worldwide, these timeless essentials represent the core values of the Valentina brand.
        </p>
      </div>
      <ProductGrid products={products} isLoading={isLoading} />
    </div>
  );
};

export default BestSellers;
