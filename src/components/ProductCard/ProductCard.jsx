import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
import { Heart, Eye, ShoppingBag, Star, X } from 'lucide-react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useContext(ShopContext);
  const [hovered, setHovered] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  
  // Quick View Local Selection States
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || null);

  const mainImage = product.images[0];
  const hoverImage = product.images[1] || product.images[0];

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultSize = product.sizes[0] || 'One Size';
    const defaultColor = product.colors[0] || { name: 'Default', code: '#000000' };
    addToCart(product, defaultSize, defaultColor, 1);
  };

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  const handleQuickViewClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickViewOpen(true);
  };

  const submitQuickViewCart = (e) => {
    e.preventDefault();
    addToCart(product, selectedSize, selectedColor, 1);
    setQuickViewOpen(false);
  };

  return (
    <>
      <div 
        className="product-card"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Image Section */}
        <Link to={`/product/${product.id}`} className="product-card-img-link">
          <div className="product-card-img-wrap">
            {/* Sale / New Badges */}
            <div className="product-badges">
              {product.isSale && <span className="badge badge-sale">Sale</span>}
              {product.isNew && <span className="badge badge-new">New</span>}
              {product.stockStatus === 'Low Stock' && <span className="badge badge-hot">Limited</span>}
            </div>

            <img 
              src={hovered ? hoverImage : mainImage} 
              alt={product.name} 
              className="product-card-img" 
              loading="lazy"
            />

            {/* Quick action overlays on hover */}
            <div className="product-card-overlays">
              <button 
                className="overlay-btn" 
                onClick={handleQuickViewClick} 
                title="Quick View"
                aria-label="Quick view product summary"
              >
                <Eye size={18} />
              </button>
              <button 
                className="overlay-btn" 
                onClick={handleQuickAdd} 
                title="Quick Add to Cart"
                aria-label="Quick add to shopping bag"
              >
                <ShoppingBag size={18} />
              </button>
            </div>
          </div>
        </Link>

        {/* Info Section */}
        <div className="product-card-info">
          <div className="brand-wishlist-row">
            <span className="product-brand">{product.brand}</span>
            <button 
              className={`wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}`}
              onClick={handleWishlistClick}
              aria-label="Toggle wishlist item"
            >
              <Heart size={16} fill={isInWishlist(product.id) ? "var(--primary)" : "none"} />
            </button>
          </div>

          <h3 className="product-title">
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </h3>

          {/* Rating */}
          <div className="product-rating">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={12} 
                  fill={i < Math.floor(product.rating) ? "var(--primary)" : "none"} 
                  color={i < Math.floor(product.rating) ? "var(--primary)" : "#CCCCCC"} 
                />
              ))}
            </div>
            <span className="rating-text">({product.reviewCount})</span>
          </div>

          {/* Sizing & Colors summary */}
          <div className="product-variations-summary">
            <div className="color-dots">
              {product.colors.slice(0, 3).map((col, idx) => (
                <span 
                  key={idx} 
                  className="color-dot" 
                  style={{ backgroundColor: col.code }}
                  title={col.name}
                />
              ))}
              {product.colors.length > 3 && <span className="colors-more">+{product.colors.length - 3}</span>}
            </div>
            <span className="sizes-text">{product.sizes.join(', ')}</span>
          </div>

          {/* Pricing Row */}
          <div className="product-price-row">
            {product.discountPrice ? (
              <>
                <span className="price discount">${product.discountPrice}</span>
                <span className="price original">${product.price}</span>
              </>
            ) : (
              <span className="price">${product.price}</span>
            )}
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {quickViewOpen && (
        <div className="quickview-modal-wrapper">
          <div className="quickview-modal-backdrop" onClick={() => setQuickViewOpen(false)}></div>
          <div className="quickview-modal-content animate-scale-up">
            <button className="quickview-close-btn" onClick={() => setQuickViewOpen(false)} aria-label="Close modal">
              <X size={20} />
            </button>

            <div className="quickview-grid">
              {/* Left Gallery */}
              <div className="quickview-gallery">
                <img src={mainImage} alt={product.name} className="quickview-main-img" />
              </div>

              {/* Right Details */}
              <div className="quickview-details">
                <span className="qv-brand">{product.brand}</span>
                <h2 className="qv-title">{product.name}</h2>
                <div className="qv-price-row">
                  {product.discountPrice ? (
                    <>
                      <span className="qv-price discount">${product.discountPrice}</span>
                      <span className="qv-price original">${product.price}</span>
                    </>
                  ) : (
                    <span className="qv-price">${product.price}</span>
                  )}
                </div>

                <p className="qv-description">{product.description}</p>

                <form onSubmit={submitQuickViewCart} className="qv-form">
                  {/* Sizes */}
                  {product.sizes[0] !== 'One Size' && (
                    <div className="qv-option-group">
                      <span className="qv-option-label">Select Size</span>
                      <div className="qv-size-selector">
                        {product.sizes.map(size => (
                          <button
                            key={size}
                            type="button"
                            className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                            onClick={() => setSelectedSize(size)}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Colors */}
                  {product.colors[0].name !== 'Default' && (
                    <div className="qv-option-group">
                      <span className="qv-option-label">Select Color: {selectedColor?.name}</span>
                      <div className="qv-color-selector">
                        {product.colors.map(col => (
                          <button
                            key={col.name}
                            type="button"
                            className={`color-btn-wrap ${selectedColor?.name === col.name ? 'active' : ''}`}
                            onClick={() => setSelectedColor(col)}
                            title={col.name}
                          >
                            <span className="color-btn-dot" style={{ backgroundColor: col.code }} />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <button type="submit" className="btn btn-primary qv-add-btn">
                    <ShoppingBag size={18} /> Add to Cart
                  </button>
                </form>

                <Link to={`/product/${product.id}`} className="qv-view-details-link" onClick={() => setQuickViewOpen(false)}>
                  View Full Product Details →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;
