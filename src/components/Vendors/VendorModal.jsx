import React, { useEffect } from 'react';
import { X, MapPin, Clock, Star, ShoppingBag } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import ProductCard from '../Products/ProductCard';

export default function VendorModal({ vendor, onClose, onSelectProduct, onFilterByVendor }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!vendor) return null;

  const vendorProducts = PRODUCTS.filter(p => p.vendorId === vendor.id);

  const handleBrowseCatalog = () => {
    onFilterByVendor(vendor.id);
    onClose();
    const productsEl = document.getElementById('products');
    if (productsEl) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = productsEl.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vendor-modal-title"
      style={{ backgroundColor: 'rgba(44, 24, 16, 0.65)', backdropFilter: 'blur(6px)', zIndex: 1060 }}
    >
      <div className="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable modal-dialog-custom">
        <div className="modal-content modal-content-custom">
          {/* Header Banner */}
          <div className="position-relative" style={{ height: '200px' }}>
            <img
              src={vendor.banner}
              alt={vendor.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(44, 24, 16, 0.8) 100%)'
              }}
            />
            <button
              onClick={onClose}
              className="btn-icon-round position-absolute top-0 end-0 m-3"
              style={{ background: '#FFFFFF', color: '#2C1810', zIndex: 2 }}
              aria-label="Close modal"
            >
              <X size={20} />
            </button>
            <div className="position-absolute bottom-0 start-0 p-4 text-white">
              <span className="bakery-badge badge-bestseller mb-1">{vendor.badge}</span>
              <h3 id="vendor-modal-title" className="font-serif text-white mb-0" style={{ fontSize: '1.75rem' }}>
                {vendor.name}
              </h3>
              <p className="small mb-0 text-white-50">{vendor.specialty} • Est. {vendor.established}</p>
            </div>
          </div>

          <div className="modal-body p-4">
            {/* Stats Row */}
            <div className="row g-3 mb-4 text-center">
              <div className="col-4">
                <div className="p-3 rounded-3" style={{ background: 'var(--color-cream-subtle)' }}>
                  <div className="fw-bold font-serif" style={{ fontSize: '1.25rem', color: '#C87D38' }}>
                    {vendor.stats.itemsSold}
                  </div>
                  <div className="text-muted small" style={{ fontSize: '0.75rem' }}>Delighted Orders</div>
                </div>
              </div>
              <div className="col-4">
                <div className="p-3 rounded-3" style={{ background: 'var(--color-cream-subtle)' }}>
                  <div className="fw-bold font-serif" style={{ fontSize: '1.25rem', color: '#9C2A44' }}>
                    {vendor.stats.repeatCustomers}
                  </div>
                  <div className="text-muted small" style={{ fontSize: '0.75rem' }}>Repeat Patrons</div>
                </div>
              </div>
              <div className="col-4">
                <div className="p-3 rounded-3" style={{ background: 'var(--color-cream-subtle)' }}>
                  <div className="fw-bold font-serif" style={{ fontSize: '1.25rem', color: '#3E7249' }}>
                    {vendor.stats.freshBatchesPerDay} Batches
                  </div>
                  <div className="text-muted small" style={{ fontSize: '0.75rem' }}>Baked Daily</div>
                </div>
              </div>
            </div>

            {/* Baker Bio & Information */}
            <div className="mb-4">
              <h5 className="font-serif fw-bold mb-2">Our Craft & Philosophy</h5>
              <p className="text-muted" style={{ lineHeight: 1.6 }}>{vendor.bio}</p>
              <div className="d-flex flex-wrap gap-3 p-3 rounded-3" style={{ background: 'var(--color-cream-card)', border: '1px solid var(--color-border)' }}>
                <div className="d-flex align-items-center gap-2 small">
                  <MapPin size={16} color="#C87D38" />
                  <span><strong>Kitchen:</strong> {vendor.location}</span>
                </div>
                <div className="d-flex align-items-center gap-2 small">
                  <Clock size={16} color="#C87D38" />
                  <span><strong>Hours:</strong> {vendor.openingHours}</span>
                </div>
                <div className="d-flex align-items-center gap-2 small">
                  <Star size={16} color="#D4A319" fill="#D4A319" />
                  <span><strong>Rating:</strong> {vendor.rating} ({vendor.reviewCount} reviews)</span>
                </div>
              </div>
            </div>

            {/* Products from this vendor */}
            <div>
              <div className="d-flex align-items-center justify-content-between mb-3">
                <h5 className="font-serif fw-bold mb-0">
                  Signature Bakes from {vendor.shortName} ({vendorProducts.length})
                </h5>
                <button
                  onClick={handleBrowseCatalog}
                  className="btn btn-sm btn-outline-dark rounded-pill px-3"
                  style={{ fontSize: '0.78rem' }}
                >
                  View In Full Catalog
                </button>
              </div>

              <div className="row g-3">
                {vendorProducts.map((product) => (
                  <div key={product.id} className="col-md-6">
                    <ProductCard
                      product={product}
                      onSelectProduct={(p) => {
                        onClose();
                        onSelectProduct(p);
                      }}
                      onFilterByVendor={() => {}}
                      compact={true}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="modal-footer bg-light p-3">
            <button onClick={onClose} className="btn-bakery-secondary py-2 px-4">
              Close
            </button>
            <button onClick={handleBrowseCatalog} className="btn-bakery-primary py-2 px-4">
              <ShoppingBag size={16} />
              <span>Browse All {vendor.shortName} Bakes</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
