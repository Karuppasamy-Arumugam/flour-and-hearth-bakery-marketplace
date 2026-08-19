import React from 'react';
import { ChefHat, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { VENDORS } from '../../data/vendors';

export default function Footer({ onSelectCategory, onSelectVendor }) {
  const scrollToSection = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      history.pushState(null, '', href);
    }
  };

  const handleCategoryLink = (e, catId) => {
    e.preventDefault();
    onSelectCategory(catId);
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

  const handleVendorLink = (e, vendorId) => {
    e.preventDefault();
    onSelectVendor(vendorId);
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
    <footer className="bg-dark text-white pt-5 pb-4" style={{ backgroundColor: '#20110B !important', borderTop: '4px solid #C87D38' }}>
      <div className="container-xl">
        <div className="row g-4 g-lg-5 mb-5">
          {/* Brand & Manifesto */}
          <div className="col-lg-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  background: '#C87D38',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <ChefHat size={24} color="#FFFFFF" />
              </div>
              <div>
                <h4 className="font-serif text-white mb-0" style={{ fontSize: '1.45rem', fontWeight: 800 }}>
                  Flour & Hearth
                </h4>
                <span style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#E4A86A', fontWeight: 700 }}>
                  Artisan Bakery Collective
                </span>
              </div>
            </div>

            <p className="text-white-50 small mb-4" style={{ lineHeight: 1.6, fontSize: '0.86rem' }}>
              Uniting premier independent bakeries, stone-milled sourdough houses, and French patisseries to deliver oven-fresh baked goods directly to your door.
            </p>

            {/* Social SVGs */}
            <div className="d-flex align-items-center gap-3 mb-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="btn-icon-round"
                style={{ background: 'rgba(255,255,255,0.08)', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.15)' }}
                aria-label="Follow Flour & Hearth on Instagram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="btn-icon-round"
                style={{ background: 'rgba(255,255,255,0.08)', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.15)' }}
                aria-label="Follow Flour & Hearth on Facebook"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="btn-icon-round"
                style={{ background: 'rgba(255,255,255,0.08)', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.15)' }}
                aria-label="Follow Flour & Hearth on X/Twitter"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                  <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Sections & Categories */}
          <div className="col-6 col-md-4 col-lg-2">
            <h6 className="text-white font-serif fw-bold mb-3" style={{ fontSize: '1.05rem', color: '#E4A86A !important' }}>
              Bake Specialties
            </h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              {CATEGORIES.slice(1, 6).map((cat) => (
                <li key={cat.id}>
                  <a
                    href={`#categories`}
                    onClick={(e) => handleCategoryLink(e, cat.id)}
                    className="text-white-50 text-decoration-none hover-white"
                  >
                    {cat.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Master Bakeries */}
          <div className="col-6 col-md-4 col-lg-3">
            <h6 className="text-white font-serif fw-bold mb-3" style={{ fontSize: '1.05rem', color: '#E4A86A !important' }}>
              Our Master Bakers
            </h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              {VENDORS.map((v) => (
                <li key={v.id}>
                  <a
                    href={`#vendors`}
                    onClick={(e) => handleVendorLink(e, v.id)}
                    className="text-white-50 text-decoration-none hover-white d-flex align-items-center justify-content-between"
                  >
                    <span>{v.shortName}</span>
                    <span className="text-muted" style={{ fontSize: '0.72rem' }}>{v.rating}★</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & Central Dispatch Hub */}
          <div className="col-md-4 col-lg-3">
            <h6 className="text-white font-serif fw-bold mb-3" style={{ fontSize: '1.05rem', color: '#E4A86A !important' }}>
              Dispatch & Hours
            </h6>
            <div className="d-flex flex-column gap-3 small text-white-50">
              <div className="d-flex align-items-start gap-2">
                <MapPin size={16} color="#C87D38" className="flex-shrink-0 mt-1" />
                <span>128 Artisan Way, Cobble Hill Pastry Promenade, NY 11201</span>
              </div>
              <div className="d-flex align-items-start gap-2">
                <Clock size={16} color="#C87D38" className="flex-shrink-0 mt-1" />
                <span>
                  Mon–Sat: 6:00 AM – 7:30 PM<br />
                  Sunday: 7:00 AM – 5:00 PM
                </span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <Phone size={16} color="#C87D38" />
                <span>+1 (800) 555-BAKE</span>
              </div>
              <div className="d-flex align-items-center gap-2">
                <Mail size={16} color="#C87D38" />
                <span>concierge@flourandhearth.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Demo Disclaimer */}
        <div className="pt-4 border-top d-flex flex-column flex-md-row align-items-center justify-content-between gap-3 small text-white-50" style={{ borderColor: 'rgba(255, 255, 255, 0.1) !important', fontSize: '0.78rem' }}>
          <div>
            © {new Date().getFullYear()} <strong>Flour & Hearth Collective</strong>. Handcrafted with passion for artisan bakers.
          </div>
          <div className="d-flex align-items-center gap-3">
            <span className="badge bg-secondary bg-opacity-25 text-white-50">
              Demonstration Single Page App
            </span>
            <a href="#hero" onClick={(e) => scrollToSection(e, '#hero')} className="text-white-50 text-decoration-none">
              Back to Top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
