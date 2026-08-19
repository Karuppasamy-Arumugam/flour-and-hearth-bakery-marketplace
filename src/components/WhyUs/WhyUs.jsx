import React from 'react';
import { Flame, Clock, HeartHandshake, Leaf, ShieldCheck } from 'lucide-react';

export default function WhyUs() {
  const benefits = [
    {
      icon: Flame,
      title: "Ancient Craft Fermentation",
      description: "Our bakeries ferment doughs for 24 to 48 hours using wild heirloom starters. This breaks down phytates, unlocking deep digestibility and complex flavors.",
      badge: "Slow Food",
      accent: "#C87D38"
    },
    {
      icon: Clock,
      title: "Dawn Oven Dispatches",
      description: "Nothing sits on a shelf for days. Every loaf, croissant, and gateau is pulled from ovens at dawn and packed fresh for same-day delivery.",
      badge: "Peak Freshness",
      accent: "#9C2A44"
    },
    {
      icon: Leaf,
      title: "Pure Heritage Ingredients",
      description: "Stone-milled organic flours, Normandy AOP butter, pasture-raised eggs, and 70% Valrhona single-origin cocoa. Zero preservatives or artificial emulsifiers.",
      badge: "Clean Label",
      accent: "#3E7249"
    },
    {
      icon: HeartHandshake,
      title: "Empowering Local Bakers",
      description: "By ordering through Flour & Hearth, 85% of revenue goes directly back to our independent bakeries, helping preserve local culinary traditions.",
      badge: "Community First",
      accent: "#D96B43"
    }
  ];

  return (
    <section id="why-us" className="py-5" style={{ background: '#FFFFFF' }}>
      <div className="container-xl">
        <div className="text-center mb-5">
          <span className="section-tag sage">The Flour & Hearth Standard</span>
          <h2 className="section-title">Why Connoisseurs Choose Our Collective</h2>
          <p className="section-subtitle mx-auto">
            We bridge the gap between world-class neighborhood bakeries and your dining table, elevating breakfast and celebrations with uncompromising authenticity.
          </p>
        </div>

        <div className="row g-4">
          {benefits.map((item, idx) => (
            <div key={idx} className="col-12 col-md-6 col-lg-3">
              <div
                className="p-4 rounded-4 h-100 d-flex flex-column justify-content-between position-relative transition-all"
                style={{
                  background: 'var(--color-cream-subtle)',
                  border: '1px solid var(--color-border)',
                  boxShadow: '0 4px 16px rgba(44, 24, 16, 0.03)'
                }}
              >
                <div>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: 14,
                        background: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 12px rgba(44, 24, 16, 0.08)'
                      }}
                    >
                      <item.icon size={26} color={item.accent} />
                    </div>
                    <span className="badge rounded-pill bg-white text-dark border px-2 py-1" style={{ fontSize: '0.72rem', fontWeight: 600 }}>
                      {item.badge}
                    </span>
                  </div>

                  <h5 className="font-serif fw-bold mb-2" style={{ fontSize: '1.18rem', color: '#2C1810' }}>
                    {item.title}
                  </h5>

                  <p className="small text-muted mb-0" style={{ fontSize: '0.86rem', lineHeight: 1.55 }}>
                    {item.description}
                  </p>
                </div>

                <div className="mt-3 pt-3 border-top" style={{ borderColor: 'rgba(74, 44, 23, 0.06)' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: item.accent }} className="d-flex align-items-center gap-1">
                    <ShieldCheck size={14} />
                    Quality Certified
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
