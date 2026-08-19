import React from 'react';
import { TESTIMONIALS } from '../../data/testimonials';
import StarRating from '../UI/StarRating';
import { Quote, CheckCircle2, Heart } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-5" style={{ background: 'var(--color-cream-subtle)' }}>
      <div className="container-xl">
        <div className="text-center mb-5">
          <span className="section-tag berry">Words of Appreciation</span>
          <h2 className="section-title">Loved by Foodies, Pastry Chefs & Families</h2>
          <p className="section-subtitle mx-auto">
            Read authentic reviews from neighborhood gourmets who trust Flour & Hearth for morning rituals and unforgettable celebrations.
          </p>
        </div>

        <div className="row g-4">
          {TESTIMONIALS.map((item) => (
            <div key={item.id} className="col-12 col-md-6">
              <div
                className="p-4 p-md-5 rounded-4 bg-white border h-100 d-flex flex-column justify-content-between position-relative shadow-sm"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <div>
                  {/* Top Quote & Rating */}
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <StarRating rating={item.rating} size={15} showCount={false} />
                    <Quote size={28} color="rgba(200, 125, 56, 0.3)" />
                  </div>

                  {/* Quote Text */}
                  <p className="font-serif mb-4" style={{ fontSize: '1.08rem', fontStyle: 'italic', lineHeight: 1.6, color: '#2C1810' }}>
                    "{item.quote}"
                  </p>
                </div>

                <div>
                  {/* Favorite Product Mention */}
                  <div className="p-2 px-3 rounded-pill bg-light border d-inline-flex align-items-center gap-2 mb-3" style={{ fontSize: '0.78rem' }}>
                    <Heart size={13} color="#9C2A44" fill="#9C2A44" />
                    <span className="text-muted">Favorite: </span>
                    <strong className="text-dark">{item.favoriteProduct}</strong>
                  </div>

                  {/* Author Meta */}
                  <div className="d-flex align-items-center gap-3 pt-3 border-top" style={{ borderColor: 'rgba(74, 44, 23, 0.08)' }}>
                    <img
                      src={item.avatar}
                      alt={item.author}
                      style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <div>
                      <div className="d-flex align-items-center gap-2">
                        <h6 className="mb-0 fw-bold font-serif" style={{ fontSize: '0.98rem' }}>{item.author}</h6>
                        {item.verifiedBuyer && (
                          <span className="badge bg-success bg-opacity-10 text-success rounded-pill d-inline-flex align-items-center gap-1" style={{ fontSize: '0.68rem' }}>
                            <CheckCircle2 size={11} /> Verified Foodie
                          </span>
                        )}
                      </div>
                      <span className="small text-muted" style={{ fontSize: '0.78rem' }}>
                        {item.role} • {item.location}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
