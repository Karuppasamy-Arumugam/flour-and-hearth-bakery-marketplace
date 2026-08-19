import React, { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import CartItem from './CartItem';
import {
  X,
  ShoppingBag,
  Tag,
  ArrowRight,
  Truck,
  Store,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export default function CartDrawer({ isOpen, onClose, onProceedToCheckout }) {
  const {
    cartItems,
    itemCount,
    subtotal,
    deliveryFee,
    discountAmount,
    taxAmount,
    totalAmount,
    taxRatePercent,
    freeDeliveryThreshold,
    deliveryType,
    setDeliveryType,
    appliedCoupon,
    couponMessage,
    applyCoupon,
    removeCoupon,
    clearCart
  } = useCart();

  const [promoInput, setPromoInput] = useState('');

  // Keyboard Escape key support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (promoInput.trim()) {
      const success = applyCoupon(promoInput);
      if (success) {
        setPromoInput('');
      }
    }
  };

  const amountNeededForFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className="drawer-content"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Cart Drawer"
      >
        {/* Header */}
        <div className="drawer-header">
          <div className="d-flex align-items-center gap-2">
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: 'var(--color-caramel-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <ShoppingBag size={18} color="#C87D38" />
            </div>
            <div>
              <h5 className="font-serif fw-bold mb-0" style={{ fontSize: '1.15rem' }}>
                Your Bakery Basket
              </h5>
              <span className="text-muted small" style={{ fontSize: '0.74rem' }}>
                {itemCount} {itemCount === 1 ? 'item' : 'items'}
              </span>
            </div>
          </div>

          <div className="d-flex align-items-center gap-2">
            {cartItems.length > 0 && (
              <button
                onClick={() => clearCart(true)}
                className="btn btn-sm btn-link text-danger text-decoration-none p-0"
                style={{ fontSize: '0.76rem' }}
                title="Clear all items from basket"
              >
                Clear Cart
              </button>
            )}
            <button
              onClick={onClose}
              className="btn-icon-round"
              style={{ width: 34, height: 34 }}
              aria-label="Close cart"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Free Shipping Progress Indicator */}
        {cartItems.length > 0 && deliveryType === 'delivery' && (
          <div className="p-3 px-4" style={{ background: 'var(--color-cream-card)', borderBottom: '1px solid var(--color-border)' }}>
            {subtotal >= freeDeliveryThreshold ? (
              <div className="d-flex align-items-center gap-2 text-success small fw-bold" style={{ fontSize: '0.8rem' }}>
                <CheckCircle2 size={16} />
                <span>You unlocked FREE Same-Day Courier Delivery!</span>
              </div>
            ) : (
              <div>
                <div className="d-flex justify-content-between small text-muted mb-1" style={{ fontSize: '0.78rem' }}>
                  <span>Add <strong>${amountNeededForFreeDelivery.toFixed(2)}</strong> for FREE Delivery</span>
                  <span>{Math.round((subtotal / freeDeliveryThreshold) * 100)}%</span>
                </div>
                <div className="progress" style={{ height: '6px' }}>
                  <div
                    className="progress-bar"
                    style={{
                      width: `${Math.min(100, (subtotal / freeDeliveryThreshold) * 100)}%`,
                      backgroundColor: '#C87D38'
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Drawer Body: Items or Empty State */}
        <div className="drawer-body">
          {cartItems.length === 0 ? (
            <div className="text-center py-5">
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: '50%',
                  background: 'var(--color-cream-subtle)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.25rem'
                }}
              >
                <ShoppingBag size={34} color="#C87D38" />
              </div>
              <h5 className="font-serif fw-bold mb-2">Your basket is empty</h5>
              <p className="text-muted small mx-auto mb-4" style={{ maxWidth: '280px', fontSize: '0.85rem' }}>
                Explore fresh sourdough, butter croissants, and gateaux from our artisan partners.
              </p>
              <button
                onClick={onClose}
                className="btn-bakery-primary py-2 px-4"
                style={{ fontSize: '0.9rem' }}
              >
                <span>Browse Fresh Bakes</span>
              </button>
            </div>
          ) : (
            <div>
              {/* Delivery vs Pickup Selector */}
              <div className="mb-3 p-1 rounded-pill bg-light border d-flex" style={{ borderColor: 'var(--color-border)' }}>
                <button
                  type="button"
                  onClick={() => setDeliveryType('delivery')}
                  className={`btn btn-sm rounded-pill flex-fill py-1 d-flex align-items-center justify-content-center gap-1 ${
                    deliveryType === 'delivery' ? 'btn-dark' : 'btn-light border-0 text-muted'
                  }`}
                  style={{ fontSize: '0.8rem', fontWeight: 600 }}
                >
                  <Truck size={14} />
                  <span>Doorstep Delivery</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryType('pickup')}
                  className={`btn btn-sm rounded-pill flex-fill py-1 d-flex align-items-center justify-content-center gap-1 ${
                    deliveryType === 'pickup' ? 'btn-dark' : 'btn-light border-0 text-muted'
                  }`}
                  style={{ fontSize: '0.8rem', fontWeight: 600 }}
                >
                  <Store size={14} />
                  <span>Bakery Pickup</span>
                </button>
              </div>

              {/* Items List */}
              <div className="mb-4">
                {cartItems.map((item) => (
                  <CartItem key={item.product.id} item={item} />
                ))}
              </div>

              {/* Promo Code Input */}
              <div className="p-3 rounded-3 mb-4" style={{ background: 'var(--color-cream-subtle)', border: '1px solid var(--color-border)' }}>
                <div className="d-flex align-items-center justify-content-between mb-2">
                  <span className="small fw-bold text-dark d-flex align-items-center gap-1" style={{ fontSize: '0.8rem' }}>
                    <Tag size={14} color="#C87D38" />
                    <span>Have a Promo Code?</span>
                  </span>
                  <span className="text-muted small" style={{ fontSize: '0.72rem' }}>
                    Try: <strong>WELCOME10</strong> or <strong>SWEET15</strong>
                  </span>
                </div>

                {appliedCoupon ? (
                  <div className="d-flex align-items-center justify-content-between p-2 rounded-3 bg-white border border-success">
                    <div className="d-flex align-items-center gap-2">
                      <span className="badge bg-success" style={{ fontSize: '0.72rem' }}>
                        {appliedCoupon.code}
                      </span>
                      <span className="small text-success fw-bold" style={{ fontSize: '0.8rem' }}>
                        {appliedCoupon.badge} Applied!
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="btn btn-sm btn-link text-danger p-0 text-decoration-none"
                      style={{ fontSize: '0.74rem' }}
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyPromo} className="d-flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                      placeholder="e.g. WELCOME10"
                      className="form-control form-control-sm rounded-pill px-3"
                      style={{ fontSize: '0.82rem' }}
                      aria-label="Enter promotional code"
                    />
                    <button
                      type="submit"
                      className="btn btn-sm btn-dark rounded-pill px-3"
                      style={{ fontSize: '0.82rem', whiteSpace: 'nowrap' }}
                    >
                      Apply
                    </button>
                  </form>
                )}

                {couponMessage && (
                  <div className={`mt-2 small d-flex align-items-center gap-1 ${couponMessage.type === 'error' ? 'text-danger' : couponMessage.type === 'warning' ? 'text-warning-emphasis' : 'text-success'}`} style={{ fontSize: '0.75rem' }}>
                    {couponMessage.type === 'error' ? <AlertCircle size={13} /> : <CheckCircle2 size={13} />}
                    <span>{couponMessage.text}</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer: Order Summary & Checkout Action */}
        {cartItems.length > 0 && (
          <div className="drawer-footer">
            <div className="d-flex flex-column gap-2 mb-3 small" style={{ fontSize: '0.86rem' }}>
              <div className="d-flex justify-content-between text-muted">
                <span>Subtotal ({itemCount} items)</span>
                <span className="fw-bold text-dark">${subtotal.toFixed(2)}</span>
              </div>

              {discountAmount > 0 && (
                <div className="d-flex justify-content-between text-success">
                  <span>Discount ({appliedCoupon?.code})</span>
                  <span className="fw-bold">-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="d-flex justify-content-between text-muted">
                <span>
                  {deliveryType === 'pickup' ? 'Bakery Pickup' : 'Courier Delivery'}
                </span>
                <span className="fw-bold text-dark">
                  {deliveryFee === 0 ? (
                    <span className="text-success">FREE</span>
                  ) : (
                    `$${deliveryFee.toFixed(2)}`
                  )}
                </span>
              </div>

              <div className="d-flex justify-content-between text-muted">
                <span>Estimated Sales Tax ({taxRatePercent}%)</span>
                <span className="fw-bold text-dark">${taxAmount.toFixed(2)}</span>
              </div>

              <div className="d-flex justify-content-between pt-2 border-top fw-bold text-dark" style={{ fontSize: '1.15rem' }}>
                <span className="font-serif">Estimated Total</span>
                <span className="font-serif" style={{ color: '#C87D38' }}>${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                onProceedToCheckout();
              }}
              className="btn-bakery-primary w-100 py-3 d-flex align-items-center justify-content-center gap-2"
              style={{ fontSize: '0.98rem' }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>
            <div className="text-center mt-2">
              <span className="text-muted" style={{ fontSize: '0.72rem' }}>
                Simulated Demonstration Checkout • No Real Payment Required
              </span>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
