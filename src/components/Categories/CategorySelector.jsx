import React from 'react';
import { CATEGORIES } from '../../data/categories';
import { Sparkles, Wheat, Croissant, Cake, Cookie, PieChart, Leaf } from 'lucide-react';

const ICON_MAP = {
  Sparkles: Sparkles,
  Wheat: Wheat,
  Croissant: Croissant,
  Cake: Cake,
  Cookie: Cookie,
  PieChart: PieChart,
  Leaf: Leaf
};

export default function CategorySelector({ selectedCategory, onSelectCategory }) {
  const handleCategoryClick = (catId) => {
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

  return (
    <section id="categories" className="py-5" style={{ background: '#FFFFFF' }}>
      <div className="container-xl">
        <div className="text-center mb-5">
          <span className="section-tag">Curated Collections</span>
          <h2 className="section-title">Explore by Baked Specialty</h2>
          <p className="section-subtitle mx-auto">
            From naturally leavened heirloom sourdough to haute patisserie and certified allergen-free bakes, explore our freshly crafted categories.
          </p>
        </div>

        <div className="row g-3 g-lg-4">
          {CATEGORIES.map((cat) => {
            const IconComponent = ICON_MAP[cat.icon] || Sparkles;
            const isSelected = selectedCategory === cat.id;

            return (
              <div key={cat.id} className="col-6 col-md-4 col-lg-3 col-xl-auto flex-xl-fill">
                <div
                  onClick={() => handleCategoryClick(cat.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCategoryClick(cat.id);
                    }
                  }}
                  className={`p-3 p-md-4 rounded-4 text-start position-relative transition-all h-100 d-flex flex-column justify-content-between ${
                    isSelected ? 'shadow-md' : 'shadow-sm'
                  }`}
                  style={{
                    background: cat.bgGradient,
                    border: isSelected ? '2px solid #C87D38' : '1px solid rgba(74, 44, 23, 0.08)',
                    cursor: 'pointer',
                    transform: isSelected ? 'translateY(-4px)' : 'none',
                    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                  aria-pressed={isSelected}
                  aria-label={`${cat.name} category, ${cat.count} items`}
                >
                  <div>
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: '12px',
                          background: '#FFFFFF',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 4px 10px rgba(0,0,0,0.06)'
                        }}
                      >
                        <IconComponent size={22} color="#C87D38" />
                      </div>
                      <span
                        className="badge rounded-pill"
                        style={{
                          background: isSelected ? '#C87D38' : '#FFFFFF',
                          color: isSelected ? '#FFFFFF' : '#2C1810',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          padding: '0.35rem 0.65rem',
                          border: '1px solid rgba(74, 44, 23, 0.08)'
                        }}
                      >
                        {cat.count} items
                      </span>
                    </div>

                    <h5
                      className="font-serif mb-1"
                      style={{
                        fontSize: '1.05rem',
                        fontWeight: 700,
                        color: '#2C1810'
                      }}
                    >
                      {cat.name}
                    </h5>

                    <p
                      className="small text-muted mb-0 d-none d-md-block"
                      style={{
                        fontSize: '0.78rem',
                        lineHeight: 1.35,
                        color: '#6B5E57'
                      }}
                    >
                      {cat.tagline}
                    </p>
                  </div>

                  <div className="mt-3 pt-2 border-top d-flex align-items-center justify-content-between" style={{ borderColor: 'rgba(74, 44, 23, 0.06)' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: isSelected ? '#C87D38' : '#6B5E57' }}>
                      {isSelected ? 'Currently Viewing' : 'Browse Category'}
                    </span>
                    <span style={{ fontSize: '0.85rem', color: '#C87D38' }}>→</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
