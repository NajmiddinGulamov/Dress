import React, { useContext, useEffect } from 'react';
import { ShopContext } from '../../context/ShopContext';
import ProductGrid from '../../components/ProductGrid/ProductGrid';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import './Wishlist.css';

const Wishlist = () => {
  const { wishlist } = useContext(ShopContext);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="wishlist-page container animate-fade-in">
      <div className="wishlist-header text-center">
        <span className="section-subtitle">Saved Items</span>
        <h1 className="wishlist-heading">My Wishlist</h1>
      </div>

      {wishlist.length === 0 ? (
        <div className="empty-wishlist text-center">
          <Heart size={48} className="empty-wishlist-icon" />
          <h3>Your Wishlist is Empty</h3>
          <p>Tap the heart icon on any product to save it to your wishlist. Your favorites will appear here.</p>
          <Link to="/shop" className="btn btn-primary">Discover Collection</Link>
        </div>
      ) : (
        <ProductGrid products={wishlist} isLoading={false} />
      )}
    </div>
  );
};

export default Wishlist;
