import React, { useState } from 'react';
import { PROMOTIONS } from '../../data/promotions';
import { useToast } from '../../context/ToastContext';
import { Copy, Check, Sparkles, Gift } from 'lucide-react';

export default function PromoBanner() {
  const { addToast } = useToast();
  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    addToast(`Coupon code "${code}" copied to clipboard!`, 'success');
    setTimeout(() => {
      setCopiedCode(null);
    }, 2500);
  };

  return (
    <section id="promotions" className="py-5" style={{ background: 'linear-gradient(135deg, #2C1810 0%, #3D2217 100%)', color: '#FFFFFF' }}>
      <div className="container-xl">
        <div className="text-center mb-4">
          <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-2" style={{ background: 'rgba(200, 125, 56, 0.25)', border: '1px solid rgba(200, 125, 56, 0.4)' }}>
            <Sparkles size={16} color="#E4A86A" />
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#FBEFEA', letterSpacing: '0.05em' }}>
              EXCLUSIVE TASTING OFFERS
            </span>
          </div>
          <h2 className="font-serif text-white mb-2" style={{ fontSize: '2.2rem' }}>
            Seasonal Delights & Master Baker Savings
          </h2>
          <p className="text-white-50 mx-auto mb-0" style={{ maxWidth: '580px', fontSize: '0.96rem' }}>
            Apply these verified coupon codes during checkout to enjoy special discounts on your artisanal bakery order.
          </p>
        </div>

        <div className="row g-4 justify-content-center">
          {PROMOTIONS.map((promo) => {
            const isCopied = copiedCode === promo.code;

            return (
              <div key={promo.code} className="col-12 col-md-6 col-lg-4">
                <div
                  className="p-4 rounded-4 position-relative h-100 d-flex flex-column justify-content-between"
                  style={{
                    background: 'rgba(255, 255, 255, 0.07)',
                    border: '1px dashed rgba(200, 125, 56, 0.5)',
                    backdropFilter: 'blur(8px)'
                  }}
                >
                  <div>
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <span className="bakery-badge badge-bestseller" style={{ fontSize: '0.78rem' }}>
                        {promo.badge}
                      </span>
                      <div className="d-flex align-items-center gap-1 text-white-50 small">
                        <Gift size={14} color="#C87D38" />
                        <span>{promo.name}</span>
                      </div>
                    </div>

                    <h5 className="text-white font-serif mb-2" style={{ fontSize: '1.25rem' }}>
                      {promo.description}
                    </h5>

                    {promo.minOrder > 0 ? (
                      <p className="small text-white-50 mb-3" style={{ fontSize: '0.8rem' }}>
                        *Valid on basket totals of ${promo.minOrder.toFixed(2)} or more.
                      </p>
                    ) : (
                      <p className="small text-white-50 mb-3" style={{ fontSize: '0.8rem' }}>
                        *No minimum order required for new bakery members.
                      </p>
                    )}
                  </div>

                  {/* Copy Coupon Code Box */}
                  <div
                    className="p-2 px-3 rounded-pill d-flex align-items-center justify-content-between"
                    style={{ background: 'rgba(0, 0, 0, 0.35)', border: '1px solid rgba(255, 255, 255, 0.12)' }}
                  >
                    <span className="font-monospace fw-bold text-white letter-spacing-1" style={{ fontSize: '1.05rem', letterSpacing: '0.08em' }}>
                      {promo.code}
                    </span>
                    <button
                      onClick={() => handleCopy(promo.code)}
                      className="btn btn-sm rounded-pill d-flex align-items-center gap-1 py-1 px-3"
                      style={{
                        background: isCopied ? '#3E7249' : '#C87D38',
                        color: '#FFFFFF',
                        border: 'none',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        transition: 'all 0.2s ease'
                      }}
                      aria-label={`Copy coupon code ${promo.code}`}
                    >
                      {isCopied ? (
                        <>
                          <Check size={14} />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy size={14} />
                          <span>Copy Code</span>
                        </>
                      )}
                    </button>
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
