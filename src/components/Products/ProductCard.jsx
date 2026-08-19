import React from 'react';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import StarRating from '../UI/StarRating';
import DietaryBadge from '../UI/DietaryBadge';
import ImageWithFallback from '../UI/ImageWithFallback';
import { Heart, Plus, Minus, Eye, Clock } from 'lucide-react';

export default function ProductCard({
  product,
  onSelectProduct,
  onFilterByVendor,
  compact = false
}) {
  const { cartItems, addToCart, updateQuantity } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const fav = isFavorite(product.id);
  const cartItem = cartItems.find(item => item.product.id === product.id);
  const inCartQty = cartItem ? cartItem.quantity : 0;

  const handleCardClick = (e) => {
    // If clicking a button or link inside, don't trigger modal
    if (e.target.closest('button') || e.target.closest('a')) return;
    onSelectProduct(product);
  };

  const getBadgeClass = (badge) => {
    switch (badge) {
      case 'Bestseller':
        return 'badge-bestseller';
      case 'Award Winner':
        return 'badge-award';
      case 'Chef\'s Choice':
      case 'Signature':
        return 'badge-fresh';
      default:
        return 'badge-special';
    }
  };

  return (
    <div
      onClick={handleCardClick}
      className={`bakery-card h-100 position-relative ${compact ? 'p-2' : ''}`}
      style={{ cursor: 'pointer' }}
    >
      {/* Product Image Container */}
      <div className="position-relative overflow-hidden" style={{ borderRadius: '18px 18px 0 0' }}>
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          title={product.name}
          category={product.categoryName}
          aspectRatio={compact ? '16/10' : '4/3'}
        />

        {/* Top Badges (Bestseller / Award) */}
        {product.badge && (
          <div className="position-absolute top-0 start-0 m-3" style={{ zIndex: 2 }}>
            <span className={`bakery-badge ${getBadgeClass(product.badge)}`}>
              {product.badge}
            </span>
          </div>
        )}

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(product.id);
          }}
          className={`btn-icon-round position-absolute top-0 end-0 m-3 ${fav ? 'active-fav' : ''}`}
          style={{ width: 36, height: 36, zIndex: 2, background: '#FFFFFF' }}
          aria-label={fav ? `Remove ${product.name} from favorites` : `Add ${product.name} to favorites`}
        >
          <Heart size={18} fill={fav ? '#9C2A44' : 'none'} color={fav ? '#9C2A44' : '#2C1810'} />
        </button>

        {/* Quick View Button overlay on hover */}
        <div
          className="position-absolute bottom-0 start-0 end-0 p-2 d-none d-md-flex justify-content-center"
          style={{
            background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(44,24,16,0.65) 100%)',
            opacity: 0.95
          }}
        >
          <span className="badge bg-white text-dark py-1 px-3 rounded-pill fw-bold shadow-sm d-flex align-items-center gap-1" style={{ fontSize: '0.72rem' }}>
            <Eye size={12} />
            Quick View Details
          </span>
        </div>
      </div>

      {/* Product Card Content */}
      <div className="p-3 p-md-4 d-flex flex-column flex-grow-1">
        {/* Vendor Name */}
        <div className="d-flex align-items-center justify-content-between mb-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (onFilterByVendor) {
                onFilterByVendor(product.vendorId);
              }
            }}
            className="btn btn-link p-0 text-decoration-none text-start"
            style={{ fontSize: '0.76rem', color: '#C87D38', fontWeight: 700 }}
          >
            {product.vendorName}
          </button>
          
          <div className="d-flex align-items-center gap-1 text-muted" style={{ fontSize: '0.72rem' }}>
            <Clock size={12} />
            <span>{product.deliveryEstimate}</span>
          </div>
        </div>

        {/* Product Title */}
        <h5
          className="font-serif mb-1 text-truncate-2"
          style={{
            fontSize: compact ? '1rem' : '1.14rem',
            fontWeight: 700,
            lineHeight: 1.3,
            minHeight: compact ? '2.4rem' : '2.8rem'
          }}
        >
          {product.name}
        </h5>

        {/* Rating */}
        <div className="mb-2">
          <StarRating rating={product.rating} reviewCount={product.reviewCount} size={13} />
        </div>

        {/* Dietary Labels */}
        <div className="mb-3">
          <DietaryBadge dietary={product.dietary} compact={true} />
        </div>

        {/* Description */}
        {!compact && (
          <p
            className="text-muted small mb-3 text-truncate-2 flex-grow-1"
            style={{ fontSize: '0.82rem', lineHeight: 1.45 }}
          >
            {product.description}
          </p>
        )}

        {/* Bottom Price & Add to Cart Controls */}
        <div className="d-flex align-items-center justify-content-between mt-auto pt-2 border-top" style={{ borderColor: 'rgba(74, 44, 23, 0.08)' }}>
          <div>
            <span className="text-muted small d-block" style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Price</span>
            <span className="font-serif fw-bold" style={{ fontSize: '1.25rem', color: '#2C1810' }}>
              ${product.price.toFixed(2)}
            </span>
          </div>

          {inCartQty > 0 ? (
            <div className="qty-stepper" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => updateQuantity(product.id, inCartQty - 1)}
                aria-label="Decrease quantity"
              >
                <Minus size={13} />
              </button>
              <span aria-label={`Quantity in cart: ${inCartQty}`}>{inCartQty}</span>
              <button
                onClick={() => addToCart(product, 1)}
                aria-label="Increase quantity"
              >
                <Plus size={13} />
              </button>
            </div>
          ) : (
            <button
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product, 1);
              }}
              className="btn-bakery-primary py-2 px-3"
              style={{ fontSize: '0.84rem' }}
              aria-label={`Add ${product.name} to cart`}
            >
              <Plus size={16} />
              <span>Add</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
