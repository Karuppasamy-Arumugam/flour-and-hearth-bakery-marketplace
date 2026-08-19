import React, { useState } from 'react';
import { Search, Sparkles, ArrowRight, ShieldCheck, Clock, Award, Star } from 'lucide-react';

export default function Hero({ onSearchSubmit }) {
  const [query, setQuery] = useState('');

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(query);
    }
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

  const quickTags = ['Sourdough', 'Butter Croissants', 'Opera Cake', 'Gluten-Free', 'Focaccia', 'Macarons'];

  const handleQuickTagClick = (tag) => {
    setQuery(tag);
    if (onSearchSubmit) {
      onSearchSubmit(tag);
    }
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
    <section id="hero" className="position-relative overflow-hidden py-5" style={{ background: 'linear-gradient(180deg, #FDFBF7 0%, #F6ECE0 100%)' }}>
      {/* Decorative Warm Ambient Glows */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(200, 125, 56, 0.15) 0%, rgba(200, 125, 56, 0) 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-10%',
          left: '-5%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(156, 42, 68, 0.12) 0%, rgba(156, 42, 68, 0) 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none'
        }}
      />

      <div className="container-xl position-relative">
        <div className="row align-items-center g-5">
          {/* Left Column: Headline & Action Controls */}
          <div className="col-lg-7">
            <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3" style={{ background: 'rgba(200, 125, 56, 0.12)', border: '1px solid rgba(200, 125, 56, 0.25)' }}>
              <Sparkles size={16} color="#C87D38" />
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#C87D38', letterSpacing: '0.04em' }}>
                6 Premier Local Artisan Bakeries Under One Roof
              </span>
            </div>

            <h1 className="display-4 fw-bold mb-3" style={{ lineHeight: 1.15, color: '#2C1810' }}>
              Handcrafted artisan bakes, delivered fresh to your door.
            </h1>

            <p className="lead mb-4" style={{ color: '#5C4E47', fontSize: '1.18rem', maxWidth: '580px' }}>
              Discover stone-deck sourdough loaves, flaky butter viennoiserie, Parisian gateaux, and certified allergen-free delicacies created by neighborhood master bakers.
            </p>

            {/* Live Search Form in Hero */}
            <form onSubmit={handleFormSubmit} className="mb-3">
              <div
                className="d-flex align-items-center p-2 rounded-pill shadow-sm"
                style={{
                  background: '#FFFFFF',
                  border: '2px solid rgba(200, 125, 56, 0.3)',
                  maxWidth: '560px'
                }}
              >
                <div className="ps-3 pe-2 text-muted">
                  <Search size={22} color="#C87D38" />
                </div>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search sourdough, croissants, macarons, vegan cakes..."
                  className="form-control border-0 shadow-none bg-transparent ps-0"
                  style={{ fontSize: '1rem', color: '#2C1810' }}
                  aria-label="Search bakery products"
                />
                <button
                  type="submit"
                  className="btn-bakery-primary px-4 py-2"
                  style={{ fontSize: '0.92rem', whiteSpace: 'nowrap' }}
                >
                  Search
                </button>
              </div>
            </form>

            {/* Quick Keyword Pills */}
            <div className="d-flex flex-wrap align-items-center gap-2 mb-4">
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#6B5E57' }}>
                Popular:
              </span>
              {quickTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleQuickTagClick(tag)}
                  className="btn btn-sm py-1 px-2 rounded-pill"
                  style={{
                    background: '#FFFFFF',
                    border: '1px solid rgba(74, 44, 23, 0.12)',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    color: '#2C1810'
                  }}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="d-flex flex-wrap gap-3">
              <a
                href="#products"
                className="btn-bakery-primary py-3 px-4"
                style={{ fontSize: '1rem' }}
              >
                <span>Explore Fresh Bakes</span>
                <ArrowRight size={18} />
              </a>
              <a
                href="#vendors"
                className="btn-bakery-secondary py-3 px-4"
                style={{ fontSize: '1rem' }}
              >
                <span>Meet Our Master Bakers</span>
              </a>
            </div>

            {/* Key Value Micro-Badges */}
            <div className="row g-3 mt-4 pt-2 border-top" style={{ borderColor: 'rgba(74, 44, 23, 0.1) !important' }}>
              <div className="col-4">
                <div className="d-flex align-items-center gap-2">
                  <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'rgba(200, 125, 56, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Clock size={18} color="#C87D38" />
                  </div>
                  <div>
                    <div className="fw-bold text-dark" style={{ fontSize: '0.85rem' }}>Baked at Dawn</div>
                    <div className="text-muted" style={{ fontSize: '0.72rem' }}>Fresh daily batches</div>
                  </div>
                </div>
              </div>
              <div className="col-4">
                <div className="d-flex align-items-center gap-2">
                  <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'rgba(62, 114, 73, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ShieldCheck size={18} color="#3E7249" />
                  </div>
                  <div>
                    <div className="fw-bold text-dark" style={{ fontSize: '0.85rem' }}>Pure Ingredients</div>
                    <div className="text-muted" style={{ fontSize: '0.72rem' }}>Zero preservatives</div>
                  </div>
                </div>
              </div>
              <div className="col-4">
                <div className="d-flex align-items-center gap-2">
                  <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'rgba(156, 42, 68, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Award size={18} color="#9C2A44" />
                  </div>
                  <div>
                    <div className="fw-bold text-dark" style={{ fontSize: '0.85rem' }}>Thermal Courier</div>
                    <div className="text-muted" style={{ fontSize: '0.72rem' }}>Crisp & warm arrival</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Collage with Floating Badges */}
          <div className="col-lg-5">
            <div className="position-relative mx-auto" style={{ maxWidth: '440px' }}>
              {/* Main Visual Image Card */}
              <div
                className="overflow-hidden rounded-4 shadow-lg position-relative"
                style={{
                  border: '8px solid #FFFFFF',
                  boxShadow: '0 25px 60px rgba(44, 24, 16, 0.18)'
                }}
              >
                <img
                  src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80"
                  alt="Fresh artisan bakery display"
                  style={{ width: '100%', height: '440px', objectFit: 'cover', display: 'block' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '24px',
                    background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(44, 24, 16, 0.85) 100%)',
                    color: '#FFFFFF'
                  }}
                >
                  <span className="bakery-badge badge-bestseller mb-1">Today's Special Oven Run</span>
                  <h4 className="text-white mb-0 font-serif">Normandy Butter Croissants</h4>
                  <p className="small mb-0 text-white-50">La Petite Parisienne Boulangerie • 4.97 ★</p>
                </div>
              </div>

              {/* Floating Social Proof Badge 1 */}
              <div
                className="position-absolute p-3 rounded-3 shadow-lg bg-white d-flex align-items-center gap-3 animate-float"
                style={{
                  top: '10%',
                  left: '-30px',
                  border: '1px solid rgba(74, 44, 23, 0.08)',
                  zIndex: 2,
                  maxWidth: '220px'
                }}
              >
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#FDEEF2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Star size={20} color="#9C2A44" fill="#9C2A44" />
                </div>
                <div>
                  <div className="fw-bold text-dark" style={{ fontSize: '0.88rem' }}>4.96 / 5.0 Rating</div>
                  <div className="text-muted" style={{ fontSize: '0.72rem' }}>From 1,800+ food lovers</div>
                </div>
              </div>

              {/* Floating Social Proof Badge 2 */}
              <div
                className="position-absolute p-3 rounded-3 shadow-lg bg-white d-flex align-items-center gap-3"
                style={{
                  bottom: '-20px',
                  right: '-20px',
                  border: '1px solid rgba(74, 44, 23, 0.08)',
                  zIndex: 2
                }}
              >
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#EEF7F1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Sparkles size={20} color="#3E7249" />
                </div>
                <div>
                  <div className="fw-bold text-dark" style={{ fontSize: '0.88rem' }}>Same-Day Delivery</div>
                  <div className="text-muted" style={{ fontSize: '0.72rem' }}>Orders dispatched warm</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
