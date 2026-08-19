import React, { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import {
  X,
  ShieldCheck,
  Truck,
  Store,
  CreditCard,
  Lock,
  ArrowRight,
  Info
} from 'lucide-react';
import OrderConfirmation from './OrderConfirmation';

export default function CheckoutModal({ isOpen, onClose }) {
  const {
    cartItems,
    subtotal,
    deliveryFee,
    discountAmount,
    taxAmount,
    totalAmount,
    taxRatePercent,
    deliveryType,
    setDeliveryType,
    appliedCoupon,
    placeSimulatedOrder
  } = useCart();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: 'San Francisco',
    postalCode: '',
    instructions: '',
    timeSlot: 'Morning (8:00 AM – 11:00 AM)',
    paymentMethod: 'credit_card',
    demoCardNumber: '4000 1234 5678 9010',
    demoCardExpiry: '12/28',
    demoCardCvv: '888',
    agreeTerms: true
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  // Keyboard Escape key support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen && !confirmedOrder) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, confirmedOrder]);

  if (!isOpen && !confirmedOrder) return null;

  const validateForm = () => {
    const newErrors = {};

    // Full name
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    }

    // Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    // Phone
    const phoneClean = formData.phone.replace(/[^0-9]/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your telephone number.';
    } else if (phoneClean.length < 7) {
      newErrors.phone = 'Please enter a valid phone number.';
    }

    // Delivery fields (if delivery)
    if (deliveryType === 'delivery') {
      if (!formData.address.trim()) {
        newErrors.address = 'Please enter your street delivery address.';
      }
      if (!formData.postalCode.trim()) {
        newErrors.postalCode = 'Please enter your postal/zip code.';
      }
    }

    // Terms
    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the demonstration terms.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate realistic network delay
    setTimeout(() => {
      const paymentLabel = formData.paymentMethod === 'credit_card'
        ? 'Demo Card (•••• 9010)'
        : formData.paymentMethod === 'apple_pay'
        ? 'Apple Pay / Google Pay Demo'
        : 'Cash upon Delivery';

      const placed = placeSimulatedOrder({
        ...formData,
        paymentMethod: paymentLabel
      });

      setIsSubmitting(false);
      setConfirmedOrder(placed);
    }, 850);
  };

  if (confirmedOrder) {
    return (
      <OrderConfirmation
        order={confirmedOrder}
        onClose={() => {
          setConfirmedOrder(null);
          onClose();
        }}
      />
    );
  }

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      style={{ backgroundColor: 'rgba(44, 24, 16, 0.65)', backdropFilter: 'blur(6px)', zIndex: 1060 }}
    >
      <div className="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable modal-dialog-custom">
        <div className="modal-content modal-content-custom">
          {/* Header */}
          <div className="d-flex align-items-center justify-content-between p-3 px-4 border-bottom bg-light">
            <div className="d-flex align-items-center gap-2">
              <Lock size={18} color="#C87D38" />
              <h5 id="checkout-modal-title" className="font-serif fw-bold mb-0" style={{ fontSize: '1.25rem' }}>
                Simulated Bakery Checkout
              </h5>
            </div>
            <button
              onClick={onClose}
              className="btn-icon-round"
              style={{ width: 34, height: 34 }}
              aria-label="Close checkout"
            >
              <X size={18} />
            </button>
          </div>

          {/* Demo Alert Banner */}
          <div className="p-3 px-4 d-flex align-items-center gap-2" style={{ background: '#FFF8E6', borderBottom: '1px solid #FFE4A0', fontSize: '0.82rem', color: '#7A5B00' }}>
            <Info size={18} className="flex-shrink-0" />
            <span>
              <strong>Demo Marketplace Simulation:</strong> No real payment card will be charged. All bakes and orders are simulated for testing.
            </span>
          </div>

          <form onSubmit={handleSubmitOrder}>
            <div className="modal-body p-4">
              <div className="row g-4">
                {/* Left Column: Form Details */}
                <div className="col-lg-7">
                  {/* 1. Contact Information */}
                  <h6 className="font-serif fw-bold mb-3 d-flex align-items-center gap-2">
                    <span className="badge rounded-circle bg-dark text-white p-1" style={{ width: 22, height: 22, fontSize: '0.72rem' }}>1</span>
                    Customer Contact
                  </h6>

                  <div className="mb-3">
                    <label className="form-label small fw-bold text-dark mb-1">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. Madeleine Chen"
                      className={`form-control rounded-3 ${errors.fullName ? 'is-invalid' : ''}`}
                      style={{ fontSize: '0.88rem' }}
                    />
                    {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
                  </div>

                  <div className="row g-2 mb-3">
                    <div className="col-sm-6">
                      <label className="form-label small fw-bold text-dark mb-1">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="you@domain.com"
                        className={`form-control rounded-3 ${errors.email ? 'is-invalid' : ''}`}
                        style={{ fontSize: '0.88rem' }}
                      />
                      {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                    </div>

                    <div className="col-sm-6">
                      <label className="form-label small fw-bold text-dark mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="(555) 234-5678"
                        className={`form-control rounded-3 ${errors.phone ? 'is-invalid' : ''}`}
                        style={{ fontSize: '0.88rem' }}
                      />
                      {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
                    </div>
                  </div>

                  {/* 2. Delivery / Fulfillment */}
                  <h6 className="font-serif fw-bold mt-4 mb-3 d-flex align-items-center gap-2">
                    <span className="badge rounded-circle bg-dark text-white p-1" style={{ width: 22, height: 22, fontSize: '0.72rem' }}>2</span>
                    Fulfillment & Schedule
                  </h6>

                  {/* Delivery / Pickup Tabs */}
                  <div className="d-flex gap-2 mb-3">
                    <button
                      type="button"
                      onClick={() => setDeliveryType('delivery')}
                      className={`btn btn-sm flex-fill py-2 rounded-3 border d-flex align-items-center justify-content-center gap-2 ${
                        deliveryType === 'delivery' ? 'btn-dark' : 'btn-light'
                      }`}
                      style={{ fontSize: '0.85rem', fontWeight: 600 }}
                    >
                      <Truck size={15} />
                      <span>Courier Delivery</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryType('pickup')}
                      className={`btn btn-sm flex-fill py-2 rounded-3 border d-flex align-items-center justify-content-center gap-2 ${
                        deliveryType === 'pickup' ? 'btn-dark' : 'btn-light'
                      }`}
                      style={{ fontSize: '0.85rem', fontWeight: 600 }}
                    >
                      <Store size={15} />
                      <span>Bakery Pickup</span>
                    </button>
                  </div>

                  {deliveryType === 'delivery' ? (
                    <>
                      <div className="mb-3">
                        <label className="form-label small fw-bold text-dark mb-1">Street Address *</label>
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          placeholder="e.g. 742 Evergreen Terrace, Apt 3B"
                          className={`form-control rounded-3 ${errors.address ? 'is-invalid' : ''}`}
                          style={{ fontSize: '0.88rem' }}
                        />
                        {errors.address && <div className="invalid-feedback">{errors.address}</div>}
                      </div>

                      <div className="row g-2 mb-3">
                        <div className="col-sm-6">
                          <label className="form-label small fw-bold text-dark mb-1">City</label>
                          <input
                            type="text"
                            name="city"
                            value={formData.city}
                            onChange={handleInputChange}
                            className="form-control rounded-3"
                            style={{ fontSize: '0.88rem' }}
                          />
                        </div>
                        <div className="col-sm-6">
                          <label className="form-label small fw-bold text-dark mb-1">Postal / Zip Code *</label>
                          <input
                            type="text"
                            name="postalCode"
                            value={formData.postalCode}
                            onChange={handleInputChange}
                            placeholder="e.g. 94102"
                            className={`form-control rounded-3 ${errors.postalCode ? 'is-invalid' : ''}`}
                            style={{ fontSize: '0.88rem' }}
                          />
                          {errors.postalCode && <div className="invalid-feedback">{errors.postalCode}</div>}
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="p-3 rounded-3 mb-3" style={{ background: 'var(--color-cream-subtle)', border: '1px solid var(--color-border)', fontSize: '0.84rem' }}>
                      <div className="fw-bold mb-1 d-flex align-items-center gap-1">
                        <Store size={15} color="#C87D38" />
                        <span>Pickup Location Hub:</span>
                      </div>
                      <p className="mb-0 text-muted">
                        Flour & Hearth Central Atelier, 128 Artisan Way, Cobble Hill. Orders will be prepared warm and packaged in insulated bakery boxes.
                      </p>
                    </div>
                  )}

                  {/* Time Slot Picker */}
                  <div className="mb-3">
                    <label className="form-label small fw-bold text-dark mb-1">Preferred Time Slot *</label>
                    <select
                      name="timeSlot"
                      value={formData.timeSlot}
                      onChange={handleInputChange}
                      className="form-select rounded-3"
                      style={{ fontSize: '0.88rem' }}
                    >
                      <option value="Morning (8:00 AM – 11:00 AM)">Morning Oven Run (8:00 AM – 11:00 AM)</option>
                      <option value="Noon (12:00 PM – 3:00 PM)">Lunch & Afternoon (12:00 PM – 3:00 PM)</option>
                      <option value="Evening (4:00 PM – 7:00 PM)">Evening Fresh Dispatch (4:00 PM – 7:00 PM)</option>
                    </select>
                  </div>

                  {/* Special Instructions */}
                  <div className="mb-4">
                    <label className="form-label small fw-bold text-dark mb-1">Delivery / Allergy Notes</label>
                    <textarea
                      name="instructions"
                      value={formData.instructions}
                      onChange={handleInputChange}
                      rows="2"
                      placeholder="e.g. Please leave on the porch / gate code 4921 / extra delicate cake"
                      className="form-control rounded-3"
                      style={{ fontSize: '0.85rem' }}
                    />
                  </div>

                  {/* 3. Payment Method */}
                  <h6 className="font-serif fw-bold mb-3 d-flex align-items-center gap-2">
                    <span className="badge rounded-circle bg-dark text-white p-1" style={{ width: 22, height: 22, fontSize: '0.72rem' }}>3</span>
                    Demo Payment Mode
                  </h6>

                  <div className="d-flex flex-column gap-2 mb-3">
                    <label
                      className={`d-flex align-items-center justify-content-between p-3 rounded-3 border cursor-pointer ${
                        formData.paymentMethod === 'credit_card' ? 'border-dark bg-light' : 'bg-white'
                      }`}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="d-flex align-items-center gap-2">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="credit_card"
                          checked={formData.paymentMethod === 'credit_card'}
                          onChange={handleInputChange}
                          className="form-check-input mt-0"
                        />
                        <span className="fw-bold" style={{ fontSize: '0.88rem' }}>Simulated Demo Card</span>
                      </div>
                      <CreditCard size={18} color="#C87D38" />
                    </label>

                    <label
                      className={`d-flex align-items-center justify-content-between p-3 rounded-3 border cursor-pointer ${
                        formData.paymentMethod === 'apple_pay' ? 'border-dark bg-light' : 'bg-white'
                      }`}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="d-flex align-items-center gap-2">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="apple_pay"
                          checked={formData.paymentMethod === 'apple_pay'}
                          onChange={handleInputChange}
                          className="form-check-input mt-0"
                        />
                        <span className="fw-bold" style={{ fontSize: '0.88rem' }}>Apple Pay / Google Pay Demo</span>
                      </div>
                      <span className="badge bg-dark">Instant 1-Click</span>
                    </label>

                    <label
                      className={`d-flex align-items-center justify-content-between p-3 rounded-3 border cursor-pointer ${
                        formData.paymentMethod === 'cod' ? 'border-dark bg-light' : 'bg-white'
                      }`}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="d-flex align-items-center gap-2">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="cod"
                          checked={formData.paymentMethod === 'cod'}
                          onChange={handleInputChange}
                          className="form-check-input mt-0"
                        />
                        <span className="fw-bold" style={{ fontSize: '0.88rem' }}>Cash upon Courier Arrival</span>
                      </div>
                      <Truck size={18} color="#3E7249" />
                    </label>
                  </div>

                  {formData.paymentMethod === 'credit_card' && (
                    <div className="p-3 rounded-3 bg-light border mb-3">
                      <div className="row g-2">
                        <div className="col-12">
                          <label className="form-label small text-muted mb-0">Demo Card Number</label>
                          <input
                            type="text"
                            disabled
                            value={formData.demoCardNumber}
                            className="form-control form-control-sm bg-white font-monospace"
                          />
                        </div>
                        <div className="col-6">
                          <label className="form-label small text-muted mb-0">Expiry</label>
                          <input
                            type="text"
                            disabled
                            value={formData.demoCardExpiry}
                            className="form-control form-control-sm bg-white font-monospace"
                          />
                        </div>
                        <div className="col-6">
                          <label className="form-label small text-muted mb-0">CVV</label>
                          <input
                            type="text"
                            disabled
                            value={formData.demoCardCvv}
                            className="form-control form-control-sm bg-white font-monospace"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Terms Checkbox */}
                  <div className="form-check mb-2">
                    <input
                      type="checkbox"
                      name="agreeTerms"
                      id="agreeTerms"
                      checked={formData.agreeTerms}
                      onChange={handleInputChange}
                      className={`form-check-input ${errors.agreeTerms ? 'is-invalid' : ''}`}
                    />
                    <label className="form-check-label small user-select-none" htmlFor="agreeTerms" style={{ fontSize: '0.8rem' }}>
                      I agree to the demonstration terms and acknowledge that this is a simulated bakery order.
                    </label>
                    {errors.agreeTerms && <div className="invalid-feedback d-block">{errors.agreeTerms}</div>}
                  </div>
                </div>

                {/* Right Column: Order Summary & Place Order */}
                <div className="col-lg-5">
                  <div className="p-4 rounded-4 bg-light border" style={{ borderColor: 'var(--color-border)' }}>
                    <h6 className="font-serif fw-bold mb-3" style={{ fontSize: '1.1rem' }}>
                      Order Summary ({cartItems.length} items)
                    </h6>

                    {/* Small list of items */}
                    <div className="d-flex flex-column gap-2 mb-3" style={{ maxHeight: '180px', overflowY: 'auto' }}>
                      {cartItems.map((item) => (
                        <div key={item.product.id} className="d-flex align-items-center justify-content-between small">
                          <div className="text-truncate pe-2">
                            <span className="fw-bold">{item.quantity}x </span>
                            <span>{item.product.name}</span>
                          </div>
                          <span className="fw-bold flex-shrink-0">${(item.product.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    {/* Price Breakdown */}
                    <div className="d-flex flex-column gap-2 pt-3 border-top small" style={{ borderColor: 'var(--color-border)', fontSize: '0.85rem' }}>
                      <div className="d-flex justify-content-between text-muted">
                        <span>Subtotal</span>
                        <span className="fw-bold text-dark">${subtotal.toFixed(2)}</span>
                      </div>

                      {discountAmount > 0 && (
                        <div className="d-flex justify-content-between text-success">
                          <span>Discount ({appliedCoupon?.code})</span>
                          <span className="fw-bold">-${discountAmount.toFixed(2)}</span>
                        </div>
                      )}

                      <div className="d-flex justify-content-between text-muted">
                        <span>{deliveryType === 'pickup' ? 'Bakery Pickup' : 'Courier Delivery'}</span>
                        <span className="fw-bold text-dark">
                          {deliveryFee === 0 ? <span className="text-success">FREE</span> : `$${deliveryFee.toFixed(2)}`}
                        </span>
                      </div>

                      <div className="d-flex justify-content-between text-muted">
                        <span>Estimated Tax ({taxRatePercent}%)</span>
                        <span className="fw-bold text-dark">${taxAmount.toFixed(2)}</span>
                      </div>

                      <div className="d-flex justify-content-between pt-2 border-top fw-bold text-dark" style={{ fontSize: '1.15rem' }}>
                        <span className="font-serif">Total Due</span>
                        <span className="font-serif" style={{ color: '#C87D38' }}>${totalAmount.toFixed(2)}</span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting || cartItems.length === 0}
                      className="btn-bakery-primary w-100 py-3 mt-4"
                      style={{ fontSize: '0.98rem' }}
                    >
                      {isSubmitting ? (
                        <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                      ) : (
                        <>
                          <span>Place Demo Order (${totalAmount.toFixed(2)})</span>
                          <ArrowRight size={18} />
                        </>
                      )}
                    </button>

                    <div className="text-center mt-3 text-muted small" style={{ fontSize: '0.74rem' }}>
                      <ShieldCheck size={14} className="text-success me-1" />
                      <span>Encrypted Demo Environment</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
