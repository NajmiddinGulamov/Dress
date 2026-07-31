import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
import { PRODUCTS } from '../../data/products';
import ProductGrid from '../../components/ProductGrid/ProductGrid';
import { Heart, ShoppingBag, Star, Minus, Plus, Ruler, Truck, ShieldCheck, RefreshCw } from 'lucide-react';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart, toggleWishlist, isInWishlist } = useContext(ShopContext);

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState([]);
  
  // Accordions state
  const [detailsExpanded, setDetailsExpanded] = useState(true);
  const [shippingExpanded, setShippingExpanded] = useState(false);

  // Zoom effect coordinates state
  const [zoomStyle, setZoomStyle] = useState({ display: 'none' });

  useEffect(() => {
    window.scrollTo(0, 0);
    const prod = PRODUCTS.find(p => p.id === parseInt(id));
    if (prod) {
      setProduct(prod);
      setActiveImage(prod.images[0]);
      setSelectedSize(prod.sizes[0] || 'One Size');
      setSelectedColor(prod.colors[0] || null);
      setQuantity(1);
      
      // Get related products (same category, excluding current product)
      const related = PRODUCTS.filter(p => p.categoryId === prod.categoryId && p.id !== prod.id).slice(0, 4);
      setRelatedProducts(related);
    }
  }, [id]);

  if (!product) {
    return (
      <div className="container product-not-found text-center">
        <h2>Product Not Found</h2>
        <p>The requested fashion item could not be retrieved.</p>
        <Link to="/shop" className="btn btn-primary">Back to Shop</Link>
      </div>
    );
  }

  // Image Zoom Handlers
  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      display: 'block',
      backgroundImage: `url(${activeImage})`,
      backgroundPosition: `${x}% ${y}%`,
      backgroundSize: '200%'
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({ display: 'none' });
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, selectedSize, selectedColor, quantity);
  };

  return (
    <div className="product-details-page container animate-fade-in">
      {/* Breadcrumbs */}
      <div className="details-breadcrumbs">
        <Link to="/">Home</Link> &nbsp;/&nbsp; 
        <Link to="/shop">Shop</Link> &nbsp;/&nbsp; 
        <Link to={`/shop?category=${product.categoryId}`}>{product.category}</Link> &nbsp;/&nbsp;
        <span className="active">{product.name}</span>
      </div>

      <div className="product-details-layout">
        {/* Left Side: Images Gallery */}
        <div className="details-gallery-wrap">
          {/* Thumbnails list */}
          <div className="gallery-thumbnails">
            {product.images.map((img, idx) => (
              <button 
                key={idx}
                className={`thumb-btn ${activeImage === img ? 'active' : ''}`}
                onClick={() => setActiveImage(img)}
              >
                <img src={img} alt={`Thumbnail review ${idx}`} />
              </button>
            ))}
          </div>

          {/* Main Visual Display Frame with Mouse Zoom */}
          <div className="gallery-main-view">
            <div 
              className="zoom-lens-container"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <img src={activeImage} alt={product.name} className="gallery-main-img" />
              <div className="zoom-lens-overlay" style={zoomStyle}></div>
            </div>
          </div>
        </div>

        {/* Right Side: Product Info */}
        <div className="details-info-wrap">
          <span className="info-brand">{product.brand}</span>
          <h1 className="info-title">{product.name}</h1>

          {/* Rating */}
          <div className="info-rating-row">
            <div className="stars">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={16} 
                  fill={i < Math.floor(product.rating) ? "var(--primary)" : "none"} 
                  color={i < Math.floor(product.rating) ? "var(--primary)" : "#CCCCCC"} 
                />
              ))}
            </div>
            <span className="rating-lbl">
              {product.rating} &bull; {product.reviewCount} Patron Reviews
            </span>
            <span className="info-stock-badge">{product.stockStatus}</span>
          </div>

          {/* Pricing */}
          <div className="info-price-row">
            {product.discountPrice ? (
              <>
                <span className="info-price discount">${product.discountPrice}</span>
                <span className="info-price original">${product.price}</span>
              </>
            ) : (
              <span className="info-price">${product.price}</span>
            )}
          </div>

          <p className="info-description">{product.description}</p>

          <form onSubmit={handleAddToCart} className="info-purchase-form">
            {/* Sizes */}
            {product.sizes[0] !== 'One Size' && (
              <div className="info-option-group">
                <div className="option-header-row">
                  <span className="option-label">Select Size</span>
                  <button 
                    type="button" 
                    className="size-guide-trigger" 
                    onClick={() => setSizeGuideOpen(true)}
                  >
                    <Ruler size={14} /> Size Guide
                  </button>
                </div>
                <div className="info-size-selector">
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
              <div className="info-option-group">
                <span className="option-label">Select Color: <strong>{selectedColor?.name}</strong></span>
                <div className="info-color-selector">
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

            {/* Quantity and Actions */}
            <div className="info-action-row">
              <div className="qty-picker">
                <button 
                  type="button" 
                  onClick={() => setQuantity(prev => prev > 1 ? prev - 1 : 1)}
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span className="qty-number">{quantity}</span>
                <button 
                  type="button" 
                  onClick={() => setQuantity(prev => prev + 1)}
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button type="submit" className="btn btn-primary add-to-cart-btn">
                <ShoppingBag size={18} /> Add to Cart
              </button>

              <button 
                type="button"
                className={`btn btn-secondary details-wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}`}
                onClick={() => toggleWishlist(product)}
                aria-label="Add to wishlist"
              >
                <Heart size={18} fill={isInWishlist(product.id) ? "var(--primary)" : "none"} />
              </button>
            </div>
          </form>

          {/* Premium trust assurances */}
          <div className="boutique-assurances">
            <div className="assurance-item">
              <Truck size={18} className="assurance-icon" />
              <div>
                <h6>Complimentary Shipping</h6>
                <p>Express courier delivery inside velvet cases.</p>
              </div>
            </div>
            <div className="assurance-item">
              <RefreshCw size={18} className="assurance-icon" />
              <div>
                <h6>Bespoke Returns</h6>
                <p>Enjoy a 30-day return cycle with free pickup.</p>
              </div>
            </div>
            <div className="assurance-item">
              <ShieldCheck size={18} className="assurance-icon" />
              <div>
                <h6>Runway Authenticity</h6>
                <p>Every order contains a certified serial hologram.</p>
              </div>
            </div>
          </div>

          {/* Accordion Lists for detailed info */}
          <div className="details-accordions">
            <div className="accordion-block">
              <button 
                className="accordion-header" 
                onClick={() => setDetailsExpanded(!detailsExpanded)}
              >
                <span>Material Details & Care</span>
                <span>{detailsExpanded ? '—' : '+'}</span>
              </button>
              {detailsExpanded && (
                <div className="accordion-body animate-fade-in">
                  <p>{product.materialInfo}</p>
                  <ul className="accordion-list">
                    {product.features.map((feat, idx) => (
                      <li key={idx}>{feat}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="accordion-block">
              <button 
                className="accordion-header" 
                onClick={() => setShippingExpanded(!shippingExpanded)}
              >
                <span>Bespoke Shipping & Returns</span>
                <span>{shippingExpanded ? '—' : '+'}</span>
              </button>
              {shippingExpanded && (
                <div className="accordion-body animate-fade-in">
                  <p>
                    All items are delivered in signature VALENTINA gift boxing, protected by dust envelopes. Orders are processed within 24 hours. Complimentary express courier shipping takes 2-4 business days worldwide.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="related-products-section">
          <div className="section-header text-center">
            <span className="section-subtitle">Auteur Selections</span>
            <h2 className="section-heading">Complete the Look</h2>
          </div>
          <ProductGrid products={relatedProducts} isLoading={false} />
        </section>
      )}

      {/* Size Guide Overlay Dialog */}
      {sizeGuideOpen && (
        <div className="sizeguide-modal-wrapper">
          <div className="sizeguide-modal-backdrop" onClick={() => setSizeGuideOpen(false)}></div>
          <div className="sizeguide-modal-content animate-scale-up">
            <button className="sizeguide-close-btn" onClick={() => setSizeGuideOpen(false)} aria-label="Close modal">
              &times;
            </button>
            <h3 className="sizeguide-title">Size Conversions</h3>
            <p className="sizeguide-intro">Measurements refer to body size, not clothing dimensions.</p>
            <div className="sizeguide-table-wrap">
              <table className="sizeguide-table">
                <thead>
                  <tr>
                    <th>US Size</th>
                    <th>EU Size</th>
                    <th>Bust (in)</th>
                    <th>Waist (in)</th>
                    <th>Hips (in)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>XS (0-2)</td>
                    <td>32-34</td>
                    <td>31-33</td>
                    <td>24-25</td>
                    <td>34-35</td>
                  </tr>
                  <tr>
                    <td>S (4-6)</td>
                    <td>36-38</td>
                    <td>34-35</td>
                    <td>26-27</td>
                    <td>36-37</td>
                  </tr>
                  <tr>
                    <td>M (8-10)</td>
                    <td>40-42</td>
                    <td>36-37</td>
                    <td>28-29</td>
                    <td>38-39</td>
                  </tr>
                  <tr>
                    <td>L (12-14)</td>
                    <td>44-46</td>
                    <td>38-40</td>
                    <td>30-32</td>
                    <td>40-42</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
