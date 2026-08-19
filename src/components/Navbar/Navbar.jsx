import React, { useState, useEffect } from 'react';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { ShoppingBag, Heart, Menu, Search, ChefHat } from 'lucide-react';
import MobileNav from './MobileNav';

export default function Navbar({
  onOpenCart,
  onOpenFavorites,
  onSearchClick,
  activeSection
}) {
  const { itemCount, subtotal } = useCart();
  const { favoriteCount } = useFavorites();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero', sectionId: 'hero' },
    { name: 'Categories', href: '#categories', sectionId: 'categories' },
    { name: 'Artisan Bakers', href: '#vendors', sectionId: 'vendors' },
    { name: 'Fresh Bakes', href: '#products', sectionId: 'products' },
    { name: 'Special Offers', href: '#promotions', sectionId: 'promotions' },
    { name: 'Why Us', href: '#why-us', sectionId: 'why-us' },
    { name: 'Reviews', href: '#testimonials', sectionId: 'testimonials' },
    { name: 'About', href: '#about', sectionId: 'about' },
    { name: 'Contact', href: '#contact', sectionId: 'contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      history.pushState(null, '', href);
    }
  };

  return (
    <>
      <header className={`bakery-navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container-xl">
          <div className="d-flex align-items-center justify-content-between">
            {/* Brand Logo & Wordmark */}
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              className="navbar-brand-wrapper"
              aria-label="Flour & Hearth - Return to home"
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: '#2C1810',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 12px rgba(44, 24, 16, 0.25)',
                  flexShrink: 0
                }}
              >
                <ChefHat size={26} color="#C87D38" />
              </div>
              <div className="d-flex flex-column">
                <span className="navbar-brand-title">Flour & Hearth</span>
                <span className="navbar-brand-subtitle">Artisan Bakery Collective</span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="d-none d-xl-flex align-items-center gap-1" aria-label="Main Navigation">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`nav-link-custom ${activeSection === link.sectionId ? 'active' : ''}`}
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Right Action Icons & Badges */}
            <div className="d-flex align-items-center gap-2">
              {/* Quick Search Button */}
              <button
                onClick={onSearchClick}
                className="btn-icon-round d-none d-sm-inline-flex"
                title="Search products, bakers & ingredients"
                aria-label="Search bakery items"
              >
                <Search size={19} />
              </button>

              {/* Favorites Button with Badge */}
              <button
                onClick={onOpenFavorites}
                className={`btn-icon-round position-relative ${favoriteCount > 0 ? 'active-fav' : ''}`}
                title="View your saved favorites"
                aria-label={`View favorites (${favoriteCount} items)`}
              >
                <Heart size={20} fill={favoriteCount > 0 ? '#9C2A44' : 'none'} />
                {favoriteCount > 0 && (
                  <span className="cart-counter-badge" style={{ background: '#9C2A44' }}>
                    {favoriteCount}
                  </span>
                )}
              </button>

              {/* Cart Drawer Trigger Button */}
              <button
                onClick={onOpenCart}
                className="btn-bakery-primary py-2 px-3 position-relative"
                style={{ fontSize: '0.9rem', gap: '0.6rem' }}
                aria-label={`Shopping cart with ${itemCount} items, subtotal $${subtotal.toFixed(2)}`}
              >
                <div className="position-relative d-inline-flex align-items-center">
                  <ShoppingBag size={19} />
                  {itemCount > 0 && (
                    <span className="cart-counter-badge" style={{ top: -8, right: -10 }}>
                      {itemCount}
                    </span>
                  )}
                </div>
                <span className="d-none d-md-inline fw-bold">
                  {itemCount > 0 ? `$${subtotal.toFixed(2)}` : 'Cart'}
                </span>
              </button>

              {/* Mobile Hamburger Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="btn-icon-round d-xl-none"
                aria-label="Open mobile navigation menu"
              >
                <Menu size={22} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <MobileNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navLinks={navLinks}
        onNavClick={handleNavClick}
        activeSection={activeSection}
        onOpenFavorites={onOpenFavorites}
        onOpenCart={onOpenCart}
        onSearchClick={onSearchClick}
      />
    </>
  );
}
