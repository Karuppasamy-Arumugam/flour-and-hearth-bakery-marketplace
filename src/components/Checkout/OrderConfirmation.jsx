import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  CheckCircle,
  Clock,
  Truck,
  Store,
  ArrowRight,
  PackageCheck
} from 'lucide-react';

export default function OrderConfirmation({ order, onClose }) {
  useEffect(() => {
    // Trigger celebratory confetti burst
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#C87D38', '#9C2A44', '#3E7249', '#D4A319']
      });
    } catch {
      // Graceful fallback if canvas-confetti is not supported
    }
  }, []);

  if (!order) return null;

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      role="dialog"
      aria-modal="true"
      style={{ backgroundColor: 'rgba(44, 24, 16, 0.7)', backdropFilter: 'blur(6px)', zIndex: 1070 }}
    >
      <div className="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable modal-dialog-custom">
        <div className="modal-content modal-content-custom">
          {/* Header Celebration Card */}
          <div className="text-center p-4 p-md-5" style={{ background: 'linear-gradient(180deg, #FBF0E4 0%, #F5E5D5 100%)', borderBottom: '1px solid var(--color-border)' }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                background: '#FFFFFF',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 24px rgba(200, 125, 56, 0.3)',
                marginBottom: '1rem'
              }}
            >
              <CheckCircle size={36} color="#3E7249" />
            </div>
            <span className="bakery-badge badge-fresh mb-2">Simulated Order Confirmed</span>
            <h2 className="font-serif fw-bold mb-1" style={{ fontSize: '1.85rem' }}>
              Your Bakes are Heading into the Oven!
            </h2>
            <p className="text-muted mb-3" style={{ fontSize: '0.94rem' }}>
              Order Reference: <strong className="text-dark font-monospace">{order.orderId}</strong>
            </p>
            <div className="d-inline-flex align-items-center gap-2 p-2 px-3 rounded-pill bg-white shadow-sm border small" style={{ fontSize: '0.82rem' }}>
              <Clock size={15} color="#C87D38" />
              <span>{order.estimatedArrival}</span>
            </div>
          </div>

          <div className="modal-body p-4">
            <div className="row g-4">
              {/* Order Info & Customer Details */}
              <div className="col-md-6">
                <h5 className="font-serif fw-bold mb-3" style={{ fontSize: '1.1rem' }}>
                  Fulfillment & Contact
                </h5>
                <div className="p-3 rounded-3 mb-3" style={{ background: 'var(--color-cream-subtle)', border: '1px solid var(--color-border)', fontSize: '0.85rem' }}>
                  <div className="d-flex align-items-center gap-2 mb-2">
                    {order.deliveryType === 'pickup' ? (
                      <>
                        <Store size={16} color="#C87D38" />
                        <strong>Bakery Pickup Selected</strong>
                      </>
                    ) : (
                      <>
                        <Truck size={16} color="#3E7249" />
                        <strong>Thermal Courier Delivery</strong>
                      </>
                    )}
                  </div>
                  <div className="mb-1"><strong>Name:</strong> {order.customer.fullName}</div>
                  <div className="mb-1"><strong>Email:</strong> {order.customer.email}</div>
                  <div className="mb-1"><strong>Phone:</strong> {order.customer.phone}</div>
                  {order.deliveryType === 'delivery' && (
                    <div className="mb-1">
                      <strong>Address:</strong> {order.customer.address}, {order.customer.city} {order.customer.postalCode}
                    </div>
                  )}
                  <div className="mb-1"><strong>Time Slot:</strong> {order.customer.timeSlot}</div>
                  {order.customer.instructions && (
                    <div className="mt-2 pt-2 border-top text-muted small">
                      <strong>Special Note:</strong> "{order.customer.instructions}"
                    </div>
                  )}
                </div>

                <div className="p-3 rounded-3" style={{ background: 'var(--color-cream-card)', border: '1px solid var(--color-border)', fontSize: '0.82rem' }}>
                  <div className="fw-bold mb-1 d-flex align-items-center gap-1">
                    <PackageCheck size={16} color="#C87D38" />
                    <span>Payment Method: {order.customer.paymentMethod}</span>
                  </div>
                  <p className="text-muted mb-0 small">
                    This order was simulated in demo mode. No actual charge has been billed. A confirmation receipt has been saved locally.
                  </p>
                </div>
              </div>

              {/* Order Items & Receipt Breakdown */}
              <div className="col-md-6">
                <h5 className="font-serif fw-bold mb-3" style={{ fontSize: '1.1rem' }}>
                  Ordered Items ({order.items.length})
                </h5>
                <div className="d-flex flex-column gap-2 mb-3" style={{ maxHeight: '220px', overflowY: 'auto' }}>
                  {order.items.map((item, idx) => (
                    <div key={idx} className="d-flex align-items-center justify-content-between p-2 rounded-2 bg-light border small">
                      <div className="d-flex align-items-center gap-2 overflow-hidden">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          style={{ width: 36, height: 36, borderRadius: 8, objectFit: 'cover' }}
                        />
                        <div className="text-truncate">
                          <div className="fw-bold text-truncate" style={{ maxWidth: '160px' }}>{item.product.name}</div>
                          <div className="text-muted" style={{ fontSize: '0.72rem' }}>Qty: {item.quantity} × ${item.product.price.toFixed(2)}</div>
                        </div>
                      </div>
                      <span className="fw-bold ms-2">${(item.product.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="p-3 rounded-3" style={{ background: 'var(--color-cream-subtle)', border: '1px solid var(--color-border)', fontSize: '0.85rem' }}>
                  <div className="d-flex justify-content-between mb-1 text-muted">
                    <span>Subtotal</span>
                    <span className="fw-bold text-dark">${order.subtotal.toFixed(2)}</span>
                  </div>
                  {order.discountAmount > 0 && (
                    <div className="d-flex justify-content-between mb-1 text-success">
                      <span>Discount ({order.appliedCoupon?.code})</span>
                      <span className="fw-bold">-${order.discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="d-flex justify-content-between mb-1 text-muted">
                    <span>{order.deliveryType === 'pickup' ? 'Pickup Fee' : 'Courier Fee'}</span>
                    <span className="fw-bold text-dark">{order.deliveryFee === 0 ? 'FREE' : `$${order.deliveryFee.toFixed(2)}`}</span>
                  </div>
                  <div className="d-flex justify-content-between mb-2 text-muted">
                    <span>Estimated Sales Tax</span>
                    <span className="fw-bold text-dark">${order.taxAmount.toFixed(2)}</span>
                  </div>
                  <div className="d-flex justify-content-between pt-2 border-top fw-bold text-dark" style={{ fontSize: '1.05rem' }}>
                    <span className="font-serif">Total Paid (Demo)</span>
                    <span className="font-serif" style={{ color: '#C87D38' }}>${order.totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="modal-footer bg-light p-3">
            <button
              onClick={onClose}
              className="btn-bakery-primary w-100 py-3"
              style={{ fontSize: '0.96rem' }}
            >
              <span>Continue Shopping at Flour & Hearth</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
