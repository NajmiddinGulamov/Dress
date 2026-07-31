import React, { useEffect, useState } from 'react';
import ProductGrid from '../../components/ProductGrid/ProductGrid';
import { PRODUCTS } from '../../data/products';
import './Sale.css';

const Sale = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => {
      setProducts(PRODUCTS.filter(p => p.isSale));
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="sale-page container animate-fade-in">
      <div className="collection-header text-center">
        <span className="section-subtitle">Exquisite Markdowns</span>
        <h1 className="collection-heading">The Season Sale</h1>
        <p className="collection-intro">
          Enjoy special markdowns on selected silk wrap gowns, structured wool blazers, and luxury accessories. A perfect moment to add timeless pieces to your wardrobe.
        </p>
      </div>
      <ProductGrid products={products} isLoading={isLoading} />
    </div>
  );
};

export default Sale;
