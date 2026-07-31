import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShopContext } from '../../context/ShopContext';
import { ShoppingBag, ChevronRight, ShieldCheck } from 'lucide-react';
import './Checkout.css';

const Checkout = () => {
  const { cartItems, getSubtotal, couponCode, couponDiscount, placeOrder, showToast } = useContext(ShopContext);
  const navigate = useNavigate();

  // Shipping Form State
  const [shippingForm, setShippingForm] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    phone: ''
  });

  // Payment Form State
  const [paymentForm, setPaymentForm] = useState({
    method: 'Credit Card',
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: ''
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    // If cart is empty, redirect back to cart page
    if (cartItems.length === 0) {
      navigate('/cart');
    }
  }, [cartItems, navigate]);

  const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShippingForm(prev => ({ ...prev, [name]: value }));
  };

  const handlePaymentChange = (e) => {
    const { name, value } = e.target;
    setPaymentForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    // Validate inputs simply
    if (!shippingForm.fullName || !shippingForm.address || !shippingForm.zipCode || !shippingForm.email) {
      showToast('Please complete all shipping address fields', 'error');
      return;
    }
    if (!paymentForm.cardNumber || !paymentForm.cvv) {
      showToast('Please complete all payment fields', 'error');
      return;
    }

    // Place order via context
    placeOrder(shippingForm, paymentForm);
    navigate('/orders');
  };

  const subtotal = getSubtotal();
  const discountAmount = (subtotal * couponDiscount) / 100;
  const shippingCharge = subtotal > 1500 ? 0 : 50;
  const finalTotal = subtotal - discountAmount + shippingCharge;

  return (
    <div className="checkout-page container animate-fade-in">
      <div className="checkout-breadcrumbs">
        <Link to="/cart">Cart</Link> &nbsp;/&nbsp; <span className="active">Checkout</span>
      </div>

      <div className="checkout-layout">
        {/* Left Side: Shipping & Payment Forms */}
        <form onSubmit={handleSubmitOrder} className="checkout-forms-panel">
          
          {/* Shipping section */}
          <div className="checkout-section">
            <h3 className="checkout-sec-title">1. Shipping Destination</h3>
            <div className="form-grid">
              <div className="form-group span-2">
                <label className="form-label" htmlFor="fullName">Full Name</label>
                <input 
                  type="text" 
                  id="fullName"
                  name="fullName"
                  value={shippingForm.fullName}
                  onChange={handleShippingChange}
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email"
                  name="email"
                  value={shippingForm.email}
                  onChange={handleShippingChange}
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="phone">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone"
                  name="phone"
                  value={shippingForm.phone}
                  onChange={handleShippingChange}
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group span-2">
                <label className="form-label" htmlFor="address">Street Address</label>
                <input 
                  type="text" 
                  id="address"
                  name="address"
                  value={shippingForm.address}
                  onChange={handleShippingChange}
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="city">City</label>
                <input 
                  type="text" 
                  id="city"
                  name="city"
                  value={shippingForm.city}
                  onChange={handleShippingChange}
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="zipCode">Zip / Postal Code</label>
                <input 
                  type="text" 
                  id="zipCode"
                  name="zipCode"
                  value={shippingForm.zipCode}
                  onChange={handleShippingChange}
                  className="form-control"
                  required
                />
              </div>
            </div>
          </div>

          {/* Payment section */}
          <div className="checkout-section">
            <h3 className="checkout-sec-title">2. Payment Methods</h3>
            
            <div className="payment-methods-selector">
              <label className="method-label active">
                <input type="radio" name="paymentMethod" defaultChecked />
                <span>Credit Card / Debit Card</span>
              </label>
            </div>

            <div className="form-grid">
              <div className="form-group span-2">
                <label className="form-label" htmlFor="cardNumber">Card Number</label>
                <input 
                  type="text" 
                  id="cardNumber"
                  name="cardNumber"
                  placeholder="xxxx xxxx xxxx xxxx"
                  value={paymentForm.cardNumber}
                  onChange={handlePaymentChange}
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group span-2">
                <label className="form-label" htmlFor="cardName">Cardholder Name</label>
                <input 
                  type="text" 
                  id="cardName"
                  name="cardName"
                  value={paymentForm.cardName}
                  onChange={handlePaymentChange}
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="expiry">Expiration Date</label>
                <input 
                  type="text" 
                  id="expiry"
                  name="expiry"
                  placeholder="MM / YY"
                  value={paymentForm.expiry}
                  onChange={handlePaymentChange}
                  className="form-control"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="cvv">CVV</label>
                <input 
                  type="password" 
                  id="cvv"
                  name="cvv"
                  placeholder="***"
                  value={paymentForm.cvv}
                  onChange={handlePaymentChange}
                  className="form-control"
                  maxLength="4"
                  required
                />
              </div>
            </div>
          </div>

          <div className="secure-checkout-badge">
            <ShieldCheck size={18} className="shield-icon" />
            <span>SSL Encrypted Secure Connection. Direct boutique fulfillment guarantee.</span>
          </div>

          <button type="submit" className="btn btn-primary place-order-btn">
            Place Order &bull; ${finalTotal.toFixed(0)}
          </button>
        </form>

        {/* Right Side: Order Review Panel */}
        <aside className="checkout-review-panel">
          <h3 className="review-panel-title font-light">Review Your Order</h3>
          <hr className="divider" />

          {/* Cart Items listing */}
          <div className="review-items-list">
            {cartItems.map((item, idx) => (
              <div key={idx} className="review-item-row">
                <img src={item.product.images[0]} alt={item.product.name} className="review-item-img" />
                <div className="review-item-details">
                  <h6>{item.product.name}</h6>
                  <p>Qty: {item.quantity} &bull; Size: {item.size}</p>
                  <span>${(item.product.discountPrice || item.product.price) * item.quantity}</span>
                </div>
              </div>
            ))}
          </div>

          <hr className="divider" />

          {/* Totals */}
          <div className="review-pricing">
            <div className="review-row">
              <span>Subtotal</span>
              <span>${subtotal}</span>
            </div>
            {couponDiscount > 0 && (
              <div className="review-row discount">
                <span>Coupon Discount ({couponDiscount}%)</span>
                <span>-${discountAmount.toFixed(0)}</span>
              </div>
            )}
            <div className="review-row">
              <span>Shipping</span>
              <span>{shippingCharge === 0 ? 'Complimentary' : `$${shippingCharge}`}</span>
            </div>
            <hr className="divider" />
            <div className="review-row total">
              <span>Final Total</span>
              <strong>${finalTotal.toFixed(0)}</strong>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
