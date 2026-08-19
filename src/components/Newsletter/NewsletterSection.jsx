import React, { useState } from 'react';
import { useToast } from '../../context/ToastContext';
import { Mail, CheckCircle2, Gift, ArrowRight } from 'lucide-react';

export default function NewsletterSection() {
  const { addToast } = useToast();
  const [email, setEmail] = useState('');
  const [error, setError] = useState(null);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (!emailRegex.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubscribed(true);
      setError(null);
      addToast('Welcome to the Baker’s Circle! Use code WELCOME10 for 10% off.', 'success');
      setEmail('');
    }, 600);
  };

  return (
    <section className="py-5 position-relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #FBF0E4 0%, #F5E5D5 100%)', borderTop: '1px solid var(--color-border)' }}>
      <div className="container-xl position-relative">
        <div className="row justify-content-center text-center">
          <div className="col-lg-8">
            <div className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3" style={{ background: '#FFFFFF', border: '1px solid rgba(200, 125, 56, 0.3)' }}>
              <Gift size={16} color="#C87D38" />
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#C87D38', letterSpacing: '0.04em' }}>
                THE BAKER’S CIRCLE DISPATCH
              </span>
            </div>

            <h2 className="font-serif fw-bold mb-3" style={{ fontSize: '2.2rem', color: '#2C1810' }}>
              Receive Dawn Tasting Drops & Secret Recipes
            </h2>

            <p className="text-muted mx-auto mb-4" style={{ maxWidth: '560px', fontSize: '1.02rem', lineHeight: 1.6 }}>
              Join 12,000+ local bakery aficionados. Get early access to weekend oven drops, holiday entremets, and enjoy <strong>10% off</strong> your first collective order.
            </p>

            {isSubscribed ? (
              <div className="p-4 rounded-4 bg-white shadow-sm border mx-auto text-center" style={{ maxWidth: '520px', borderColor: 'var(--color-sage)' }}>
                <div className="d-inline-flex align-items-center justify-content-center mb-2" style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--color-sage-light)' }}>
                  <CheckCircle2 size={24} color="#3E7249" />
                </div>
                <h5 className="font-serif fw-bold mb-1">You’re on the VIP Tasting List!</h5>
                <p className="text-muted small mb-3" style={{ fontSize: '0.88rem' }}>
                  Use code <span className="badge bg-dark font-monospace px-2 py-1">WELCOME10</span> at checkout to unlock your 10% tasting discount.
                </p>
                <button
                  onClick={() => setIsSubscribed(false)}
                  className="btn btn-sm btn-outline-secondary rounded-pill px-3"
                  style={{ fontSize: '0.78rem' }}
                >
                  Subscribe another email
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: '520px' }}>
                <div className="d-flex flex-column flex-sm-row gap-2 p-2 rounded-pill bg-white shadow-sm border" style={{ borderColor: 'var(--color-border)' }}>
                  <div className="d-flex align-items-center ps-3 flex-grow-1">
                    <Mail size={18} color="#C87D38" className="me-2 flex-shrink-0" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="Enter your email for 10% off..."
                      className="form-control border-0 shadow-none bg-transparent ps-0"
                      style={{ fontSize: '0.94rem' }}
                      aria-label="Email address for bakery newsletter"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-bakery-primary px-4 py-2 flex-shrink-0"
                    style={{ fontSize: '0.92rem' }}
                  >
                    {isSubmitting ? (
                      <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                    ) : (
                      <>
                        <span>Join Club</span>
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                </div>
                {error && (
                  <div className="text-danger small mt-2 fw-semibold" style={{ fontSize: '0.8rem' }}>
                    {error}
                  </div>
                )}
                <div className="text-muted small mt-3" style={{ fontSize: '0.75rem' }}>
                  🔒 We respect your inbox privacy. Unsubscribe anytime with 1 click.
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
