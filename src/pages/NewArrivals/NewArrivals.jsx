import React, { useEffect, useState } from 'react';
import ProductGrid from '../../components/ProductGrid/ProductGrid';
import { PRODUCTS } from '../../data/products';
import './NewArrivals.css';

const NewArrivals = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const timer = setTimeout(() => {
      setProducts(PRODUCTS.filter(p => p.isNew));
      setIsLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="newarrivals-page container animate-fade-in">
      <div className="collection-header text-center">
        <span className="section-subtitle">Auteur Runway</span>
        <h1 className="collection-heading">New Arrivals</h1>
        <p className="collection-intro">
          Explore the latest additions to our design vault. Featuring modern styles crafted with meticulous attention to tailoring, draping, and fabrics.
        </p>
      </div>
      <ProductGrid products={products} isLoading={isLoading} />
    </div>
  );
};

export default NewArrivals;
