import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { useToast } from './ToastContext';
import { validateCoupon } from '../data/promotions';

const CartContext = createContext();
const CART_STORAGE_KEY = 'flour_hearth_cart';
const ORDERS_STORAGE_KEY = 'flour_hearth_orders';

const TAX_RATE = 0.0825; // 8.25% local bakery sales tax
const BASE_DELIVERY_FEE = 4.99;
const FREE_DELIVERY_THRESHOLD = 40.00;

export function CartProvider({ children }) {
  const { addToast } = useToast();

  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Failed to load cart from storage', e);
      return [];
    }
  });

  const [deliveryType, setDeliveryType] = useState('delivery'); // 'delivery' or 'pickup'
  const [couponCodeInput, setCouponCodeInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponMessage, setCouponMessage] = useState(null);

  const [placedOrders, setPlacedOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error('Failed to load orders from storage', e);
      return [];
    }
  });

  // Save cart changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (e) {
      console.error('Failed to save cart to storage', e);
    }
  }, [cartItems]);

  // Save order history
  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(placedOrders));
    } catch (e) {
      console.error('Failed to save orders to storage', e);
    }
  }, [placedOrders]);

  // Calculate Subtotal
  const subtotal = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  }, [cartItems]);

  // Calculate Total Item Count
  const itemCount = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  }, [cartItems]);

  // Delivery Fee calculation
  const deliveryFee = useMemo(() => {
    if (cartItems.length === 0) return 0;
    if (deliveryType === 'pickup') return 0;
    if (appliedCoupon && appliedCoupon.discountType === 'free_shipping') return 0;
    if (subtotal >= FREE_DELIVERY_THRESHOLD) return 0;
    return BASE_DELIVERY_FEE;
  }, [cartItems.length, deliveryType, appliedCoupon, subtotal]);

  // Discount calculation
  const discountAmount = useMemo(() => {
    if (!appliedCoupon || subtotal === 0) return 0;

    if (appliedCoupon.minOrder && subtotal < appliedCoupon.minOrder) {
      return 0;
    }

    if (appliedCoupon.discountType === 'percentage') {
      return (subtotal * appliedCoupon.discountValue) / 100;
    }
    if (appliedCoupon.discountType === 'fixed') {
      return Math.min(appliedCoupon.discountValue, subtotal);
    }
    if (appliedCoupon.discountType === 'free_shipping') {
      return 0;
    }
    return 0;
  }, [appliedCoupon, subtotal]);

  // Tax calculation
  const taxableAmount = Math.max(0, subtotal - discountAmount);
  const taxAmount = taxableAmount * TAX_RATE;

  // Final Total
  const totalAmount = Math.max(0, taxableAmount + deliveryFee + taxAmount);

  // Actions
  const addToCart = (product, quantity = 1, silent = false) => {
    if (quantity <= 0) return;

    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => item.product.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        const newQty = updated[existingIndex].quantity + quantity;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty
        };
        return updated;
      } else {
        return [...prev, { product, quantity, addedAt: Date.now() }];
      }
    });

    if (!silent) {
      addToast(`Added ${quantity}x "${product.name}" to cart!`, 'success');
    }
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (productId) => {
    const itemToRemove = cartItems.find(i => i.product.id === productId);
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
    if (itemToRemove) {
      addToast(`Removed "${itemToRemove.product.name}" from your cart.`, 'info');
    }
  };

  const clearCart = (notify = true) => {
    setCartItems([]);
    setAppliedCoupon(null);
    setCouponMessage(null);
    if (notify) {
      addToast('Cart has been cleared.', 'info');
    }
  };

  const applyCoupon = (code) => {
    if (!code || !code.trim()) {
      setCouponMessage({ type: 'error', text: 'Please enter a valid coupon code.' });
      return false;
    }

    if (cartItems.length === 0) {
      setCouponMessage({ type: 'error', text: 'Please add items to your cart before applying coupons.' });
      return false;
    }

    const result = validateCoupon(code, subtotal);

    if (result.valid) {
      setAppliedCoupon(result.promo);
      setCouponMessage({ type: 'success', text: result.message });
      addToast(`Coupon "${result.promo.code}" applied successfully!`, 'success');
      return true;
    } else {
      setCouponMessage({ type: 'error', text: result.error });
      addToast(result.error, 'error');
      return false;
    }
  };

  const removeCoupon = () => {
    if (appliedCoupon) {
      const code = appliedCoupon.code;
      setAppliedCoupon(null);
      setCouponMessage(null);
      addToast(`Coupon "${code}" removed.`, 'info');
    }
  };

  // Place simulated order
  const placeSimulatedOrder = (orderData) => {
    const orderNumber = `FH-${Math.floor(100000 + Math.random() * 900000)}`;
    const now = new Date();
    
    const newOrder = {
      orderId: orderNumber,
      orderDate: now.toISOString(),
      formattedDate: now.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      items: [...cartItems],
      subtotal,
      discountAmount,
      deliveryFee,
      taxAmount,
      totalAmount,
      deliveryType,
      appliedCoupon: appliedCoupon ? { ...appliedCoupon } : null,
      customer: { ...orderData },
      status: 'Confirmed & In The Oven',
      estimatedArrival: deliveryType === 'pickup' 
        ? 'Ready for pickup in 25–35 minutes' 
        : 'Estimated delivery in 35–45 minutes'
    };

    setPlacedOrders(prev => [newOrder, ...prev]);
    clearCart(false);
    return newOrder;
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      itemCount,
      subtotal,
      deliveryFee,
      discountAmount,
      taxAmount,
      totalAmount,
      taxRatePercent: (TAX_RATE * 100).toFixed(2),
      freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
      deliveryType,
      setDeliveryType,
      appliedCoupon,
      couponMessage,
      couponCodeInput,
      setCouponCodeInput,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      applyCoupon,
      removeCoupon,
      placeSimulatedOrder,
      placedOrders
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
