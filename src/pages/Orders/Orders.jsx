import React, { useContext, useEffect } from 'react';
import { ShopContext } from '../../context/ShopContext';
import { Link } from 'react-router-dom';
import { ShoppingBag, Check, Truck, Clock } from 'lucide-react';
import './Orders.css';

const Orders = () => {
  const { orders } = useContext(ShopContext);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="orders-page container animate-fade-in">
      <div className="orders-header text-center">
        <span className="section-subtitle">Account Records</span>
        <h1 className="orders-heading">Order History</h1>
      </div>

      {orders.length === 0 ? (
        <div className="empty-orders text-center">
          <ShoppingBag size={48} className="empty-orders-icon" />
          <h3>No Orders Placed Yet</h3>
          <p>You haven't placed any orders in our boutique yet. Start exploring our collections.</p>
          <Link to="/shop" className="btn btn-primary">Discover Collection</Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.orderId} className="order-block-card">
              {/* Order Metadata Title Header */}
              <div className="order-card-header">
                <div className="header-meta">
                  <span className="meta-lbl">ORDER ID</span>
                  <strong className="meta-val">{order.orderId}</strong>
                </div>
                <div className="header-meta">
                  <span className="meta-lbl">DATE PLACED</span>
                  <strong className="meta-val">{order.date}</strong>
                </div>
                <div className="header-meta">
                  <span className="meta-lbl">TOTAL PRICE</span>
                  <strong className="meta-val">${order.total.toFixed(0)}</strong>
                </div>
                <div className="header-status">
                  <span className={`status-badge ${order.status.toLowerCase()}`}>
                    <Clock size={12} /> {order.status}
                  </span>
                </div>
              </div>

              {/* Order Purchased Items List */}
              <div className="order-card-body">
                <div className="order-items-grid">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="order-item-row">
                      <img src={item.product.images[0]} alt={item.product.name} className="order-item-img" />
                      <div className="order-item-details">
                        <span className="order-item-brand">{item.product.brand}</span>
                        <h5>{item.product.name}</h5>
                        <p className="order-item-meta">
                          Size: {item.size} &bull; Color: {item.color.name} &bull; Qty: {item.quantity}
                        </p>
                        <span className="order-item-price">${item.product.discountPrice || item.product.price}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Shipping info row */}
                <div className="order-card-footer">
                  <div className="footer-address">
                    <h6>Delivery Address</h6>
                    <p>
                      <strong>{order.shippingAddress.fullName}</strong><br />
                      {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.zipCode}
                    </p>
                  </div>
                  <div className="footer-payment">
                    <h6>Payment Method</h6>
                    <p>{order.paymentMethod}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
