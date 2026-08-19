import React, { useEffect } from 'react';
import { X, ChefHat, Heart, ShoppingBag, Search, Sparkles, Clock } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';

export default function MobileNav({
  isOpen,
  onClose,
  navLinks,
  onNavClick,
  activeSection,
  onOpenFavorites,
  onOpenCart,
  onSearchClick
}) {
  const { itemCount } = useCart();
  const { favoriteCount } = useFavorites();

  // Close drawer on ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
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

  const handleLinkClick = (e, href) => {
    onClose();
    onNavClick(e, href);
  };

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className="drawer-content"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        style={{ maxWidth: 360 }}
      >
        <div className="drawer-header">
          <div className="d-flex align-items-center gap-2">
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: '#2C1810',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <ChefHat size={22} color="#C87D38" />
            </div>
            <div>
              <h5 className="mb-0 font-serif" style={{ fontSize: '1.2rem', fontWeight: 800 }}>
                Flour & Hearth
              </h5>
              <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#C87D38', fontWeight: 700 }}>
                Artisan Marketplace
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="btn-icon-round"
            style={{ width: 36, height: 36 }}
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body p-3">
          {/* Quick Action Search Trigger */}
          <button
            onClick={() => {
              onClose();
              onSearchClick();
            }}
            className="btn-bakery-secondary w-100 mb-3 justify-content-start py-2 px-3 text-muted"
            style={{ fontSize: '0.9rem' }}
          >
            <Search size={18} color="#C87D38" />
            <span>Search bakes, bakers, ingredients...</span>
          </button>

          {/* Quick Action Favorites & Cart */}
          <div className="d-flex gap-2 mb-4">
            <button
              onClick={() => {
                onClose();
                onOpenFavorites();
              }}
              className="btn-bakery-secondary flex-fill py-2 px-2"
              style={{ fontSize: '0.85rem' }}
            >
              <Heart size={16} color="#9C2A44" fill={favoriteCount > 0 ? '#9C2A44' : 'none'} />
              <span>Favorites ({favoriteCount})</span>
            </button>
            <button
              onClick={() => {
                onClose();
                onOpenCart();
              }}
              className="btn-bakery-primary flex-fill py-2 px-2"
              style={{ fontSize: '0.85rem' }}
            >
              <ShoppingBag size={16} />
              <span>Cart ({itemCount})</span>
            </button>
          </div>

          {/* Navigation Links */}
          <div className="d-flex flex-column gap-1">
            <span className="text-uppercase fw-bold text-muted mb-1" style={{ fontSize: '0.72rem', letterSpacing: '0.08em' }}>
              Menu
            </span>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`py-2 px-3 rounded-3 text-decoration-none fw-bold d-flex align-items-center justify-content-between ${
                  activeSection === link.sectionId
                    ? 'bg-light text-warning-emphasis'
                    : 'text-dark'
                }`}
                style={{
                  fontSize: '0.96rem',
                  backgroundColor: activeSection === link.sectionId ? 'var(--color-caramel-light)' : 'transparent',
                  color: activeSection === link.sectionId ? 'var(--color-caramel-hover)' : 'var(--color-espresso)'
                }}
              >
                <span>{link.name}</span>
                {link.sectionId === 'promotions' && (
                  <span className="bakery-badge badge-bestseller" style={{ fontSize: '0.65rem' }}>
                    Deals
                  </span>
                )}
              </a>
            ))}
          </div>

          {/* Bakery Delivery Info in Drawer */}
          <div className="mt-4 p-3 rounded-3" style={{ background: 'var(--color-cream-subtle)', border: '1px solid var(--color-border)' }}>
            <div className="d-flex align-items-center gap-2 mb-2">
              <Sparkles size={16} color="#C87D38" />
              <span className="fw-bold" style={{ fontSize: '0.85rem' }}>Same-Day Bakery Courier</span>
            </div>
            <p className="small mb-2 text-muted" style={{ fontSize: '0.8rem' }}>
              Fresh daily bakes delivered warm in temperature-regulated packaging. Free delivery on orders $40+.
            </p>
            <div className="d-flex align-items-center gap-2 text-muted" style={{ fontSize: '0.78rem' }}>
              <Clock size={14} />
              <span>Baking daily from 5:00 AM</span>
            </div>
          </div>
        </div>

        <div className="drawer-footer text-center">
          <p className="small mb-0 text-muted" style={{ fontSize: '0.75rem' }}>
            © {new Date().getFullYear()} Flour & Hearth Artisan Marketplace
          </p>
        </div>
      </div>
    </>
  );
}
