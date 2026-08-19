import React from 'react';
import { ChefHat, Wheat, Heart } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-5" style={{ background: '#FFFFFF' }}>
      <div className="container-xl">
        <div className="row align-items-center g-5">
          {/* Left Column: Visual Grid */}
          <div className="col-lg-6">
            <div className="row g-3">
              <div className="col-6">
                <div className="rounded-4 overflow-hidden shadow-sm mb-3" style={{ height: '220px' }}>
                  <img
                    src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80"
                    alt="Master baker dusting flour on sourdough"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div className="p-4 rounded-4" style={{ background: 'var(--color-caramel-light)' }}>
                  <h4 className="font-serif fw-bold mb-1" style={{ color: '#C87D38' }}>100%</h4>
                  <p className="small mb-0 text-muted" style={{ fontSize: '0.82rem' }}>
                    Artisan handmade batches with stone-deck ovens
                  </p>
                </div>
              </div>

              <div className="col-6 pt-4">
                <div className="p-4 rounded-4 mb-3" style={{ background: 'var(--color-berry-light)' }}>
                  <h4 className="font-serif fw-bold mb-1" style={{ color: '#9C2A44' }}>6 Master</h4>
                  <p className="small mb-0 text-muted" style={{ fontSize: '0.82rem' }}>
                    Award-winning neighborhood bakeries united in one collective
                  </p>
                </div>
                <div className="rounded-4 overflow-hidden shadow-sm" style={{ height: '220px' }}>
                  <img
                    src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80"
                    alt="Haute patisserie desserts display"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Story */}
          <div className="col-lg-6">
            <span className="section-tag">Our Artisan Heritage</span>
            <h2 className="section-title">Born from a Love of Flour, Water & Time</h2>
            
            <p className="lead" style={{ fontSize: '1.05rem', color: '#5C4E47', lineHeight: 1.65 }}>
              In an era of rushed factory production and shelf-stable chemicals, <strong>Flour & Hearth</strong> was born as a digital haven celebrating the timeless soul of traditional baking.
            </p>

            <p className="text-muted" style={{ fontSize: '0.94rem', lineHeight: 1.6 }}>
              We bring together master sourdough bakers, classic French patissiers, Nordic cardamom artists, and dedicated allergen-free confectioners under a single unified marketplace. 
            </p>

            <p className="text-muted mb-4" style={{ fontSize: '0.94rem', lineHeight: 1.6 }}>
              When you order from Flour & Hearth, your breakfast or dessert isn’t pulled from a cold distribution warehouse. It is baked at dawn right here in your neighborhood, packed in insulated thermal carriers, and delivered while still singing with oven warmth.
            </p>

            <div className="d-flex flex-wrap gap-4 pt-2 border-top" style={{ borderColor: 'rgba(74, 44, 23, 0.08)' }}>
              <div>
                <div className="d-flex align-items-center gap-2 mb-1">
                  <Wheat size={18} color="#C87D38" />
                  <span className="fw-bold" style={{ fontSize: '0.9rem' }}>Ancient Grains</span>
                </div>
                <span className="text-muted small" style={{ fontSize: '0.78rem' }}>Stone-milled flours</span>
              </div>

              <div>
                <div className="d-flex align-items-center gap-2 mb-1">
                  <ChefHat size={18} color="#9C2A44" />
                  <span className="fw-bold" style={{ fontSize: '0.9rem' }}>Vetted Chefs</span>
                </div>
                <span className="text-muted small" style={{ fontSize: '0.78rem' }}>Generational recipes</span>
              </div>

              <div>
                <div className="d-flex align-items-center gap-2 mb-1">
                  <Heart size={18} color="#3E7249" />
                  <span className="fw-bold" style={{ fontSize: '0.9rem' }}>Pure Ingredients</span>
                </div>
                <span className="text-muted small" style={{ fontSize: '0.78rem' }}>Zero artificial fillers</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
