import React, { useState, useEffect } from 'react';
import { ToastProvider } from './context/ToastContext';
import { FavoritesProvider, useFavorites } from './context/FavoritesContext';
import { CartProvider } from './context/CartContext';
import Toast from './components/UI/Toast';
import ScrollToTop from './components/UI/ScrollToTop';

import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import CategorySelector from './components/Categories/CategorySelector';
import VendorSection from './components/Vendors/VendorSection';
import ProductSection from './components/Products/ProductSection';
import PromoBanner from './components/Promotions/PromoBanner';
import WhyUs from './components/WhyUs/WhyUs';
import Testimonials from './components/Testimonials/Testimonials';
import AboutSection from './components/About/AboutSection';
import ContactSection from './components/Contact/ContactSection';
import NewsletterSection from './components/Newsletter/NewsletterSection';
import Footer from './components/Footer/Footer';

import CartDrawer from './components/Cart/CartDrawer';
import FavoritesDrawer from './components/Favorites/FavoritesDrawer';
import CheckoutModal from './components/Checkout/CheckoutModal';

function MainApp() {
  const { favoriteIds } = useFavorites();

  // Modals & Drawers State
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Filters State
  const initialFilters = {
    search: '',
    category: 'all',
    vendor: 'all',
    dietary: {
      isVegetarian: false,
      isVegan: false,
      isGlutenFree: false,
      isNutFree: false,
      isEggless: false,
      isSugarFree: false,
    },
    maxPrice: 60,
    minRating: 0,
    availability: 'all',
    onlyFavorites: false,
  };

  const [filters, setFilters] = useState(initialFilters);
  const [activeSection, setActiveSection] = useState('hero');

  // ScrollSpy to update active navbar link
  useEffect(() => {
    const sections = [
      'hero',
      'categories',
      'vendors',
      'products',
      'promotions',
      'why-us',
      'testimonials',
      'about',
      'contact'
    ];

    const handleScroll = () => {
      const scrollPos = window.scrollY + 120;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter actions
  const handleSelectCategory = (catId) => {
    setFilters(prev => ({
      ...prev,
      category: catId
    }));
  };

  const handleSelectVendor = (vendorId) => {
    setFilters(prev => ({
      ...prev,
      vendor: vendorId
    }));
  };

  const handleSearchSubmit = (query) => {
    setFilters(prev => ({
      ...prev,
      search: query
    }));
  };

  const handleResetFilters = () => {
    setFilters(initialFilters);
  };

  const handleFilterFavoritesOnly = () => {
    setFilters(prev => ({
      ...prev,
      onlyFavorites: true
    }));
  };

  const handleNavbarSearchClick = () => {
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
      // Focus search input
      setTimeout(() => {
        const searchInput = productsEl.querySelector('input[type="text"]');
        if (searchInput) searchInput.focus();
      }, 350);
    }
  };

  return (
    <div className="min-vh-100 d-flex flex-column" style={{ background: 'var(--color-cream-bg)' }}>
      {/* Toast Notification Container */}
      <Toast />

      {/* Sticky Header Navigation */}
      <Navbar
        onOpenCart={() => setIsCartOpen(true)}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onSearchClick={handleNavbarSearchClick}
        activeSection={activeSection}
      />

      {/* Main Page Content */}
      <main className="flex-grow-1">
        {/* 1. Hero Area */}
        <Hero
          onSearchSubmit={handleSearchSubmit}
        />

        {/* 2. Category Selector */}
        <CategorySelector
          selectedCategory={filters.category}
          onSelectCategory={handleSelectCategory}
        />

        {/* 3. Featured Bakery Vendors */}
        <VendorSection
          onSelectVendor={handleSelectVendor}
          onSelectProduct={() => {}}
        />

        {/* 4. Product Catalog Discovery & Filters */}
        <ProductSection
          filters={filters}
          onFilterChange={setFilters}
          onResetFilters={handleResetFilters}
          onSelectVendor={handleSelectVendor}
          favoriteIds={favoriteIds}
        />

        {/* 5. Special Promotional Offer Banner */}
        <PromoBanner />

        {/* 6. Why Choose Us Benefits */}
        <WhyUs />

        {/* 7. Customer Testimonials */}
        <Testimonials />

        {/* 8. About Section */}
        <AboutSection />

        {/* 9. Contact Form & Concierge Hours */}
        <ContactSection />

        {/* 10. Newsletter Signup with Reward */}
        <NewsletterSection />
      </main>

      {/* 11. Complete Footer */}
      <Footer
        onSelectCategory={handleSelectCategory}
        onSelectVendor={handleSelectVendor}
      />

      {/* Slide-out Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
      />

      {/* Favorites Drawer */}
      <FavoritesDrawer
        isOpen={isFavoritesOpen}
        onClose={() => setIsFavoritesOpen(false)}
        onSelectProduct={() => {}}
        onFilterFavoritesOnly={handleFilterFavoritesOnly}
      />

      {/* Simulated Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />

      {/* Floating Scroll to Top */}
      <ScrollToTop />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <FavoritesProvider>
        <CartProvider>
          <MainApp />
        </CartProvider>
      </FavoritesProvider>
    </ToastProvider>
  );
}
