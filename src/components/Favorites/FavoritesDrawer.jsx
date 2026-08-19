import React, { useEffect } from 'react';
import { useFavorites } from '../../context/FavoritesContext';
import { useCart } from '../../context/CartContext';
import { X, Heart, Trash2, ShoppingBag, Plus } from 'lucide-react';
import ImageWithFallback from '../UI/ImageWithFallback';

export default function FavoritesDrawer({
  isOpen,
  onClose,
  onSelectProduct,
  onFilterFavoritesOnly
}) {
  const { favoriteProducts, favoriteCount, toggleFavorite, clearFavorites } = useFavorites();
  const { addToCart } = useCart();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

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

  const handleAddAllToCart = () => {
    favoriteProducts.forEach(prod => {
      addToCart(prod, 1, true);
    });
    onClose();
  };

  const handleShowInCatalog = () => {
    onFilterFavoritesOnly();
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
    <>
      <div className="drawer-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className="drawer-content"
        role="dialog"
        aria-modal="true"
        aria-label="Saved Favorites Drawer"
      >
        <div className="drawer-header">
          <div className="d-flex align-items-center gap-2">
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: 'var(--color-berry-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Heart size={18} color="#9C2A44" fill="#9C2A44" />
            </div>
            <div>
              <h5 className="font-serif fw-bold mb-0" style={{ fontSize: '1.15rem' }}>
                Saved Favorites
              </h5>
              <span className="text-muted small" style={{ fontSize: '0.74rem' }}>
                {favoriteCount} {favoriteCount === 1 ? 'bake saved' : 'bakes saved'}
              </span>
            </div>
          </div>

          <div className="d-flex align-items-center gap-2">
            {favoriteCount > 0 && (
              <button
                onClick={clearFavorites}
                className="btn btn-sm btn-link text-danger text-decoration-none p-0"
                style={{ fontSize: '0.76rem' }}
              >
                Clear All
              </button>
            )}
            <button
              onClick={onClose}
              className="btn-icon-round"
              style={{ width: 34, height: 34 }}
              aria-label="Close favorites"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="drawer-body">
          {favoriteCount === 0 ? (
            <div className="text-center py-5">
              <div
                style={{
                  width: 72,
                  height: 72,
                  borderRadius: '50%',
                  background: 'var(--color-berry-light)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.25rem'
                }}
              >
                <Heart size={34} color="#9C2A44" />
              </div>
              <h5 className="font-serif fw-bold mb-2">No favorites saved yet</h5>
              <p className="text-muted small mx-auto mb-4" style={{ maxWidth: '280px', fontSize: '0.85rem' }}>
                Click the heart icon on any pastry, sourdough loaf, or cake to save it here for quick re-ordering.
              </p>
              <button
                onClick={onClose}
                className="btn-bakery-primary py-2 px-4"
                style={{ fontSize: '0.9rem' }}
              >
                <span>Discover Bakes</span>
              </button>
            </div>
          ) : (
            <div className="d-flex flex-column gap-3">
              {favoriteProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="p-3 rounded-3 border bg-white shadow-sm d-flex align-items-center justify-content-between gap-3"
                  style={{ borderColor: 'var(--color-border)' }}
                >
                  <div
                    onClick={() => {
                      onClose();
                      onSelectProduct(prod);
                    }}
                    className="d-flex align-items-center gap-3 cursor-pointer overflow-hidden"
                    style={{ cursor: 'pointer' }}
                  >
                    <div style={{ width: 60, height: 60, borderRadius: 10, overflow: 'hidden', flexShrink: 0 }}>
                      <ImageWithFallback src={prod.image} alt={prod.name} aspectRatio="1/1" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="small text-muted d-block text-truncate" style={{ fontSize: '0.72rem', color: '#C87D38', fontWeight: 600 }}>
                        {prod.vendorName}
                      </span>
                      <h6 className="font-serif fw-bold mb-1 text-truncate" style={{ fontSize: '0.94rem' }}>
                        {prod.name}
                      </h6>
                      <span className="fw-bold text-dark" style={{ fontSize: '0.9rem' }}>
                        ${prod.price.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="d-flex align-items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => addToCart(prod, 1)}
                      className="btn btn-sm btn-dark rounded-pill px-3 py-1 d-flex align-items-center gap-1"
                      style={{ fontSize: '0.78rem' }}
                      aria-label={`Add ${prod.name} to cart`}
                    >
                      <Plus size={14} />
                      <span>Add</span>
                    </button>
                    <button
                      onClick={() => toggleFavorite(prod.id)}
                      className="btn btn-sm btn-link text-muted p-0"
                      aria-label={`Remove ${prod.name} from favorites`}
                    >
                      <Trash2 size={16} color="#9C2A44" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {favoriteCount > 0 && (
          <div className="drawer-footer d-flex flex-column gap-2">
            <button
              onClick={handleAddAllToCart}
              className="btn-bakery-primary w-100 py-3 d-flex align-items-center justify-content-center gap-2"
              style={{ fontSize: '0.94rem' }}
            >
              <ShoppingBag size={18} />
              <span>Add All {favoriteCount} Items to Basket</span>
            </button>
            <button
              onClick={handleShowInCatalog}
              className="btn-bakery-secondary w-100 py-2"
              style={{ fontSize: '0.86rem' }}
            >
              Filter Full Catalog to Favorites
            </button>
          </div>
        )}
      </div>
    </>
  );
}
