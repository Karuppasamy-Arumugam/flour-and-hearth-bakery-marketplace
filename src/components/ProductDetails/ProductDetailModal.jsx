import React, { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import StarRating from '../UI/StarRating';
import DietaryBadge from '../UI/DietaryBadge';
import ImageWithFallback from '../UI/ImageWithFallback';
import { PRODUCTS } from '../../data/products';
import {
  X,
  Heart,
  Plus,
  Minus,
  ShoppingBag,
  Clock,
  AlertTriangle,
  ChefHat,
  Truck
} from 'lucide-react';

export default function ProductDetailModal({
  product,
  onClose,
  onSelectProduct,
  onFilterByVendor
}) {
  const { addToCart, cartItems } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [quantity, setQuantity] = useState(1);

  // Keyboard Escape key support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!product) return null;

  const fav = isFavorite(product.id);
  const cartItem = cartItems.find(item => item.product.id === product.id);

  // Related products from same category or same vendor (excluding this item)
  const relatedProducts = PRODUCTS.filter(
    p => p.id !== product.id && (p.category === product.category || p.vendorId === product.vendorId)
  ).slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleSelectRelated = (rel) => {
    setQuantity(1);
    onSelectProduct(rel);
  };

  return (
    <div
      className="modal fade show d-block"
      tabIndex="-1"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      style={{ backgroundColor: 'rgba(44, 24, 16, 0.65)', backdropFilter: 'blur(6px)', zIndex: 1060 }}
    >
      <div className="modal-dialog modal-dialog-centered modal-lg modal-dialog-scrollable modal-dialog-custom">
        <div className="modal-content modal-content-custom">
          {/* Header Close Bar */}
          <div className="d-flex align-items-center justify-content-between p-3 px-4 border-bottom bg-light">
            <div className="d-flex align-items-center gap-2">
              <ChefHat size={18} color="#C87D38" />
              <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#2C1810' }}>
                {product.categoryName}
              </span>
            </div>
            <button
              onClick={onClose}
              className="btn-icon-round"
              style={{ width: 34, height: 34 }}
              aria-label="Close product details"
            >
              <X size={18} />
            </button>
          </div>

          <div className="modal-body p-4">
            <div className="row g-4">
              {/* Left Column: Large Product Image & Badges */}
              <div className="col-md-6">
                <div className="position-relative rounded-4 overflow-hidden shadow-sm">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    title={product.name}
                    aspectRatio="4/3"
                  />
                  {product.badge && (
                    <div className="position-absolute top-0 start-0 m-3">
                      <span className="bakery-badge badge-bestseller">
                        {product.badge}
                      </span>
                    </div>
                  )}
                  <button
                    onClick={() => toggleFavorite(product.id)}
                    className={`btn-icon-round position-absolute top-0 end-0 m-3 ${fav ? 'active-fav' : ''}`}
                    style={{ width: 38, height: 38, background: '#FFFFFF' }}
                    aria-label={fav ? 'Remove from favorites' : 'Save to favorites'}
                  >
                    <Heart size={20} fill={fav ? '#9C2A44' : 'none'} color={fav ? '#9C2A44' : '#2C1810'} />
                  </button>
                </div>

                {/* Preparation & Delivery Timing Info */}
                <div className="mt-3 p-3 rounded-3" style={{ background: 'var(--color-cream-subtle)', border: '1px solid var(--color-border)' }}>
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <Clock size={16} color="#C87D38" />
                    <span style={{ fontSize: '0.84rem', fontWeight: 700, color: '#2C1810' }}>
                      Baking Schedule: {product.prepTime}
                    </span>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <Truck size={16} color="#3E7249" />
                    <span style={{ fontSize: '0.84rem', color: '#6B5E57' }}>
                      Delivery Window: {product.deliveryEstimate} (Warm Courier)
                    </span>
                  </div>
                  {product.servingSize && (
                    <div className="small text-muted mt-2 pt-2 border-top" style={{ fontSize: '0.78rem' }}>
                      <strong>Portion:</strong> {product.servingSize}
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Title, Vendor, Pricing, Add-to-Cart */}
              <div className="col-md-6 d-flex flex-column">
                <button
                  onClick={() => {
                    onFilterByVendor(product.vendorId);
                    onClose();
                  }}
                  className="btn btn-link p-0 text-start text-decoration-none mb-1"
                  style={{ fontSize: '0.86rem', color: '#C87D38', fontWeight: 700 }}
                >
                  By {product.vendorName} →
                </button>

                <h3 id="product-modal-title" className="font-serif fw-bold mb-2" style={{ fontSize: '1.65rem' }}>
                  {product.name}
                </h3>

                <div className="d-flex align-items-center gap-3 mb-3">
                  <StarRating rating={product.rating} reviewCount={product.reviewCount} size={15} />
                  <span className="badge bg-success bg-opacity-10 text-success rounded-pill px-2 py-1" style={{ fontSize: '0.74rem', fontWeight: 700 }}>
                    {product.stockStatus === 'in_stock' ? 'In Stock Daily' : 'Limited Batch Run'}
                  </span>
                </div>

                <div className="mb-3">
                  <DietaryBadge dietary={product.dietary} compact={false} />
                </div>

                <p className="text-muted mb-3" style={{ fontSize: '0.92rem', lineHeight: 1.55 }}>
                  {product.description}
                </p>

                {/* Price & Quantity Controls */}
                <div className="p-3 rounded-3 mb-3" style={{ background: 'var(--color-cream-card)', border: '1px solid var(--color-border)' }}>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                      <span className="text-muted small d-block" style={{ fontSize: '0.72rem', textTransform: 'uppercase' }}>Item Price</span>
                      <span className="font-serif fw-bold" style={{ fontSize: '1.65rem', color: '#2C1810' }}>
                        ${product.price.toFixed(2)}
                      </span>
                    </div>

                    <div className="d-flex align-items-center gap-2">
                      <span className="small text-muted fw-bold" style={{ fontSize: '0.8rem' }}>Qty:</span>
                      <div className="qty-stepper">
                        <button
                          type="button"
                          onClick={() => setQuantity(q => Math.max(1, q - 1))}
                          disabled={quantity <= 1}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>
                        <span>{quantity}</span>
                        <button
                          type="button"
                          onClick={() => setQuantity(q => q + 1)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleAddToCart}
                    className="btn-bakery-primary w-100 py-3"
                    style={{ fontSize: '0.96rem' }}
                  >
                    <ShoppingBag size={18} />
                    <span>
                      Add {quantity} to Cart • ${(product.price * quantity).toFixed(2)}
                    </span>
                  </button>

                  {cartItem && (
                    <div className="text-center mt-2" style={{ fontSize: '0.78rem', color: '#3E7249', fontWeight: 600 }}>
                      ✓ {cartItem.quantity} already in your cart
                    </div>
                  )}
                </div>

                {/* Allergen Warning Box */}
                {product.allergens && product.allergens.length > 0 && (
                  <div className="p-3 rounded-3 mb-3" style={{ background: 'var(--color-terracotta-light)', border: '1px solid rgba(217, 107, 67, 0.2)' }}>
                    <div className="d-flex align-items-center gap-2 mb-1">
                      <AlertTriangle size={16} color="#D96B43" />
                      <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#D96B43' }}>
                        Allergen Information
                      </span>
                    </div>
                    <p className="small mb-0" style={{ fontSize: '0.8rem', color: '#5C4E47' }}>
                      Contains: <strong>{product.allergens.join(', ')}</strong>. Prepared in an artisanal kitchen environment.
                    </p>
                  </div>
                )}

                {/* Ingredients List */}
                {product.ingredients && product.ingredients.length > 0 && (
                  <div>
                    <span className="fw-bold d-block mb-1 text-dark" style={{ fontSize: '0.82rem' }}>
                      Artisanal Ingredients:
                    </span>
                    <div className="d-flex flex-wrap gap-1">
                      {product.ingredients.map((ing, idx) => (
                        <span
                          key={idx}
                          className="badge bg-white text-muted border rounded-pill py-1 px-2"
                          style={{ fontSize: '0.74rem', fontWeight: 500 }}
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Related Products Suggestions */}
            {relatedProducts.length > 0 && (
              <div className="mt-5 pt-4 border-top">
                <h5 className="font-serif fw-bold mb-3" style={{ fontSize: '1.2rem' }}>
                  You Might Also Love
                </h5>
                <div className="row g-3">
                  {relatedProducts.map((rel) => (
                    <div key={rel.id} className="col-12 col-md-4">
                      <div
                        onClick={() => handleSelectRelated(rel)}
                        className="p-2 rounded-3 border bg-white cursor-pointer h-100 d-flex align-items-center gap-2 hover-shadow"
                        style={{ cursor: 'pointer', transition: 'all 0.2s ease' }}
                      >
                        <img
                          src={rel.image}
                          alt={rel.name}
                          style={{ width: 60, height: 60, borderRadius: 10, objectFit: 'cover' }}
                        />
                        <div className="overflow-hidden">
                          <h6 className="small fw-bold mb-0 text-truncate">{rel.name}</h6>
                          <span className="small text-muted d-block">${rel.price.toFixed(2)}</span>
                          <span style={{ fontSize: '0.7rem', color: '#C87D38' }}>View bake →</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="modal-footer bg-light p-3">
            <button onClick={onClose} className="btn-bakery-secondary py-2 px-4">
              Continue Browsing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
