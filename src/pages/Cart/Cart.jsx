import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../../context/ShopContext';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, Tag, ShoppingBag, X } from 'lucide-react';
import './Cart.css';

const Cart = () => {
  const { 
    cartItems, 
    updateCartQuantity, 
    removeFromCart, 
    getSubtotal, 
    couponCode, 
    couponDiscount, 
    applyPromoCode, 
    removePromoCode 
  } = useContext(ShopContext);

  const [promoInput, setPromoInput] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const subtotal = getSubtotal();
  const discountAmount = (subtotal * couponDiscount) / 100;
  const shippingCharge = subtotal > 1500 || subtotal === 0 ? 0 : 50;
  const finalTotal = subtotal - discountAmount + shippingCharge;

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    if (promoInput.trim()) {
      applyPromoCode(promoInput);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-page container animate-fade-in">
        <div className="cart-header text-center">
          <span className="section-subtitle">Shopping Bag</span>
          <h1 className="cart-heading">Your Cart</h1>
        </div>
        <div className="empty-cart text-center">
          <ShoppingBag size={48} className="empty-cart-icon" />
          <h3>Your Cart is Empty</h3>
          <p>You haven't added any premium designs to your shopping bag yet.</p>
          <Link to="/shop" className="btn btn-primary">Discover Collection</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page container animate-fade-in">
      <div className="cart-header text-center">
        <span className="section-subtitle">Shopping Bag</span>
        <h1 className="cart-heading">Your Cart</h1>
      </div>

      <div className="cart-layout">
        {/* Left Side: Items List */}
        <div className="cart-items-panel">
          <div className="cart-table-header">
            <span>Product Details</span>
            <span>Quantity</span>
            <span>Subtotal</span>
          </div>

          <div className="cart-items-list">
            {cartItems.map((item, idx) => {
              const { product, size, color, quantity } = item;
              const price = product.discountPrice || product.price;

              return (
                <div key={`${product.id}-${size}-${color.name}-${idx}`} className="cart-item-row">
                  {/* Product Details Column */}
                  <div className="cart-item-info">
                    <img src={product.images[0]} alt={product.name} className="cart-item-img" />
                    <div className="cart-item-details">
                      <span className="item-brand">{product.brand}</span>
                      <h4 className="item-name">
                        <Link to={`/product/${product.id}`}>{product.name}</Link>
                      </h4>
                      <p className="item-options">
                        Size: <span className="opt-val">{size}</span> &bull; Color: <span className="opt-val">{color.name}</span>
                      </p>
                      <span className="item-price">${price}</span>
                    </div>
                  </div>

                  {/* Quantity Column */}
                  <div className="cart-item-qty">
                    <div className="qty-picker cart-qty">
                      <button 
                        onClick={() => updateCartQuantity(product.id, size, color.name, quantity - 1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="qty-number">{quantity}</span>
                      <button 
                        onClick={() => updateCartQuantity(product.id, size, color.name, quantity + 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(product.id, size, color.name)}
                      className="cart-remove-btn"
                      title="Remove product"
                    >
                      <Trash2 size={16} /> Remove
                    </button>
                  </div>

                  {/* Subtotal Column */}
                  <div className="cart-item-total">
                    <span>${price * quantity}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Order Summary Panel */}
        <aside className="cart-summary-panel">
          <h3 className="summary-title font-light">Order Summary</h3>
          <hr className="summary-divider" />

          {/* Pricing breakdowns */}
          <div className="summary-rows">
            <div className="summary-row">
              <span>Cart Subtotal</span>
              <span>${subtotal}</span>
            </div>

            {couponDiscount > 0 && (
              <div className="summary-row discount">
                <span>Promo Discount ({couponDiscount}%)</span>
                <span>-${discountAmount.toFixed(0)}</span>
              </div>
            )}

            <div className="summary-row">
              <span>Shipping (Express Courier)</span>
              <span>{shippingCharge === 0 ? 'Complimentary' : `$${shippingCharge}`}</span>
            </div>
            
            {shippingCharge > 0 && (
              <p className="shipping-hint">Add ${(1500 - subtotal)} more to qualify for Free Shipping.</p>
            )}
          </div>

          <hr className="summary-divider" />

          <div className="summary-total-row">
            <span>Total</span>
            <strong className="summary-final-total">${finalTotal.toFixed(0)}</strong>
          </div>

          {/* Promo code box */}
          <form onSubmit={handlePromoSubmit} className="cart-promo-form">
            <div className="promo-input-wrap">
              <Tag size={16} className="tag-icon" />
              <input 
                type="text" 
                placeholder="Promo Code" 
                value={promoInput} 
                onChange={(e) => setPromoInput(e.target.value)}
                className="form-control promo-input"
                disabled={couponCode !== ''}
              />
              {couponCode ? (
                <button type="button" onClick={removePromoCode} className="promo-remove-btn" title="Remove promo">
                  <X size={16} />
                </button>
              ) : (
                <button type="submit" className="btn btn-primary promo-btn-submit">
                  Apply
                </button>
              )}
            </div>
            {couponCode && (
              <span className="promo-success-lbl">Code "{couponCode}" applied successfully!</span>
            )}
          </form>

          <Link to="/checkout" className="btn btn-primary checkout-btn-link">
            Proceed to Checkout
          </Link>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
