import React, { createContext, useState, useEffect } from 'react';
import { PRODUCTS } from '../data/products';

export const ShopContext = createContext(null);

export const ShopContextProvider = (props) => {
  // Theme State
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved || 'light';
  });

  // Cart State
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Wishlist State
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // User Auth State
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  // Order History State
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('orders');
    return saved ? JSON.parse(saved) : [];
  });

  // Coupon State
  const [couponCode, setCouponCode] = useState('');
  const [couponDiscount, setCouponDiscount] = useState(0); // percentage

  // Toast Notifications
  const [toasts, setToasts] = useState([]);

  // Apply Theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Sync Cart
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Sync Wishlist
  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Sync User
  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  // Sync Orders
  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  // Theme Toggle function
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
    showToast('Theme switched successfully', 'success');
  };

  // Toast trigger
  const showToast = (message, type = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3000);
  };

  // Cart Functions
  const addToCart = (product, size, color, quantity = 1) => {
    setCartItems(prev => {
      // Find if item already in cart with same size & color
      const existingIdx = prev.findIndex(
        item => item.product.id === product.id && item.size === size && item.color.name === color.name
      );

      if (existingIdx > -1) {
        const newCart = [...prev];
        newCart[existingIdx].quantity += quantity;
        return newCart;
      } else {
        return [...prev, { product, size, color, quantity }];
      }
    });
    showToast(`Added ${product.name} to cart`, 'success');
  };

  const removeFromCart = (productId, size, colorName) => {
    setCartItems(prev => prev.filter(
      item => !(item.product.id === productId && item.size === size && item.color.name === colorName)
    ));
    showToast('Removed item from cart', 'info');
  };

  const updateCartQuantity = (productId, size, colorName, newQty) => {
    if (newQty <= 0) {
      removeFromCart(productId, size, colorName);
      return;
    }
    setCartItems(prev => prev.map(item => {
      if (item.product.id === productId && item.size === size && item.color.name === colorName) {
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCartItems([]);
    setCouponCode('');
    setCouponDiscount(0);
  };

  // Wishlist Functions
  const toggleWishlist = (product) => {
    const exists = wishlist.some(item => item.id === product.id);
    if (exists) {
      setWishlist(prev => prev.filter(item => item.id !== product.id));
      showToast('Removed from Wishlist', 'info');
    } else {
      setWishlist(prev => [...prev, product]);
      showToast('Added to Wishlist', 'success');
    }
  };

  const isInWishlist = (productId) => {
    return wishlist.some(item => item.id === productId);
  };

  // Auth Functions
  const loginUser = (email, password) => {
    // Simple mock authentication
    const mockUser = {
      name: 'Isabella Bennett',
      email: email,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
      memberSince: 'January 2026',
      role: 'VIP Diamond Member'
    };
    setUser(mockUser);
    showToast('Welcome back, Isabella!', 'success');
    return true;
  };

  const registerUser = (name, email, password) => {
    const mockUser = {
      name: name,
      email: email,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      memberSince: 'July 2026',
      role: 'Bronze Member'
    };
    setUser(mockUser);
    showToast('Registration successful! Welcome to the club.', 'success');
    return true;
  };

  const logoutUser = () => {
    setUser(null);
    showToast('Logged out successfully', 'info');
  };

  const updateProfile = (updatedDetails) => {
    setUser(prev => ({ ...prev, ...updatedDetails }));
    showToast('Profile updated', 'success');
  };

  // Apply Promo Code
  const applyPromoCode = (code) => {
    const codes = {
      'PREMIUM10': 10,
      'FASHION20': 20,
      'VIPLUXE': 30
    };
    const cleanCode = code.toUpperCase().trim();
    if (codes[cleanCode]) {
      setCouponDiscount(codes[cleanCode]);
      setCouponCode(cleanCode);
      showToast(`Promo applied! ${codes[cleanCode]}% discount.`, 'success');
      return true;
    } else {
      showToast('Invalid coupon code', 'error');
      return false;
    }
  };

  const removePromoCode = () => {
    setCouponCode('');
    setCouponDiscount(0);
    showToast('Promo code removed', 'info');
  };

  // Checkout and Order Placement
  const placeOrder = (billingDetails, paymentDetails) => {
    const subtotal = cartItems.reduce((acc, item) => {
      const price = item.product.discountPrice || item.product.price;
      return acc + price * item.quantity;
    }, 0);
    const discount = (subtotal * couponDiscount) / 100;
    const shipping = subtotal > 1500 ? 0 : 50;
    const total = subtotal - discount + shipping;

    const newOrder = {
      orderId: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      items: [...cartItems],
      subtotal,
      discount,
      shipping,
      total,
      status: 'Processing',
      shippingAddress: billingDetails,
      paymentMethod: paymentDetails.method || 'Credit Card'
    };

    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    showToast('Order placed successfully!', 'success');
    return newOrder;
  };

  // Calculations
  const getSubtotal = () => {
    return cartItems.reduce((acc, item) => {
      const price = item.product.discountPrice || item.product.price;
      return acc + price * item.quantity;
    }, 0);
  };

  const getCartCount = () => {
    return cartItems.reduce((acc, item) => acc + item.quantity, 0);
  };

  const contextValue = {
    theme,
    toggleTheme,
    cartItems,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    wishlist,
    toggleWishlist,
    isInWishlist,
    user,
    loginUser,
    registerUser,
    logoutUser,
    updateProfile,
    orders,
    placeOrder,
    couponCode,
    couponDiscount,
    applyPromoCode,
    removePromoCode,
    toasts,
    showToast,
    getSubtotal,
    getCartCount
  };

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};
