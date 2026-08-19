import React, { useState } from 'react';
import { useToast } from '../../context/ToastContext';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function ContactSection() {
  const { addToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Catering & Custom Orders',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name.';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errs.email = 'Please enter your email.';
    } else if (!emailRegex.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = 'Please include a message of at least 10 characters.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedSuccess(true);
      addToast('Thank you! Your message has been sent to our master bakers.', 'success');
      setFormData({
        name: '',
        email: '',
        topic: 'Catering & Custom Orders',
        message: ''
      });
      setTimeout(() => setSubmittedSuccess(false), 6000);
    }, 700);
  };

  return (
    <section id="contact" className="py-5" style={{ background: 'var(--color-cream-subtle)' }}>
      <div className="container-xl">
        <div className="text-center mb-5">
          <span className="section-tag">Get in Touch</span>
          <h2 className="section-title">We’d Love to Hear from You</h2>
          <p className="section-subtitle mx-auto">
            Have questions about custom multi-tiered gateaux, allergen kitchen safety, corporate pastry catering, or bakery partnerships? Drop us a note!
          </p>
        </div>

        <div className="row g-4 align-items-stretch">
          {/* Left Column: Contact Cards & Hours */}
          <div className="col-lg-5">
            <div className="p-4 p-md-5 rounded-4 bg-white border h-100 d-flex flex-column justify-content-between shadow-sm" style={{ borderColor: 'var(--color-border)' }}>
              <div>
                <h4 className="font-serif fw-bold mb-4" style={{ fontSize: '1.4rem' }}>
                  Flour & Hearth Concierge
                </h4>

                <div className="d-flex flex-column gap-4">
                  <div className="d-flex align-items-start gap-3">
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--color-caramel-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <MapPin size={20} color="#C87D38" />
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">Central Bakehouse Hub</h6>
                      <p className="small text-muted mb-0">
                        128 Artisan Way, Cobble Hill Pastry Promenade, NY 11201
                      </p>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--color-berry-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Clock size={20} color="#9C2A44" />
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">Oven & Courier Hours</h6>
                      <p className="small text-muted mb-0">
                        Monday – Saturday: 6:00 AM – 7:30 PM<br />
                        Sunday: 7:00 AM – 5:00 PM
                      </p>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--color-sage-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Mail size={20} color="#3E7249" />
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">Customer Support & Orders</h6>
                      <p className="small text-muted mb-0">
                        orders@flourandhearth.com<br />
                        concierge@flourandhearth.com
                      </p>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--color-terracotta-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Phone size={20} color="#D96B43" />
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">Toll-Free Bakery Hotline</h6>
                      <p className="small text-muted mb-0">
                        +1 (800) 555-BAKE (2253)
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-top" style={{ borderColor: 'rgba(74, 44, 23, 0.08)' }}>
                <span className="small text-muted" style={{ fontSize: '0.78rem' }}>
                  Average concierge response time: <strong>under 15 minutes</strong> during baking hours.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Validated Form */}
          <div className="col-lg-7">
            <div className="p-4 p-md-5 rounded-4 bg-white border h-100 shadow-sm position-relative" style={{ borderColor: 'var(--color-border)' }}>
              <h4 className="font-serif fw-bold mb-2" style={{ fontSize: '1.4rem' }}>
                Send a Message to Our Bakers
              </h4>
              <p className="text-muted small mb-4" style={{ fontSize: '0.88rem' }}>
                Fill out the details below and our team will get back to you with personalized recommendations or answers.
              </p>

              {submittedSuccess && (
                <div className="p-3 mb-4 rounded-3 bg-success bg-opacity-10 border border-success text-success d-flex align-items-center gap-2">
                  <CheckCircle2 size={20} className="flex-shrink-0" />
                  <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                    Message received! Chef Antoine and our concierge will respond shortly.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row g-3 mb-3">
                  <div className="col-sm-6">
                    <label className="form-label small fw-bold text-dark mb-1">Your Name *</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: null });
                      }}
                      placeholder="e.g. Eleanor Vance"
                      className={`form-control rounded-3 ${errors.name ? 'is-invalid' : ''}`}
                      style={{ fontSize: '0.88rem' }}
                    />
                    {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                  </div>

                  <div className="col-sm-6">
                    <label className="form-label small fw-bold text-dark mb-1">Email Address *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: null });
                      }}
                      placeholder="eleanor@domain.com"
                      className={`form-control rounded-3 ${errors.email ? 'is-invalid' : ''}`}
                      style={{ fontSize: '0.88rem' }}
                    />
                    {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label small fw-bold text-dark mb-1">Inquiry Topic</label>
                  <select
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="form-select rounded-3"
                    style={{ fontSize: '0.88rem' }}
                  >
                    <option value="Catering & Custom Orders">Catering & Celebration Gateaux</option>
                    <option value="Allergen & Dietary Inquiries">Allergen & Gluten-Free Kitchen Protocols</option>
                    <option value="Order Tracking & Courier Delivery">Order Tracking & Courier Delivery</option>
                    <option value="Bakery Partnership Application">Bakery Partnership Application</option>
                    <option value="General Feedback">General Feedback & Praise</option>
                  </select>
                </div>

                <div className="mb-4">
                  <label className="form-label small fw-bold text-dark mb-1">Your Message *</label>
                  <textarea
                    rows="4"
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: null });
                    }}
                    placeholder="Tell us about your event, dietary inquiries, or order questions..."
                    className={`form-control rounded-3 ${errors.message ? 'is-invalid' : ''}`}
                    style={{ fontSize: '0.88rem' }}
                  />
                  {errors.message && <div className="invalid-feedback">{errors.message}</div>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-bakery-primary w-100 py-3 d-flex align-items-center justify-content-center gap-2"
                  style={{ fontSize: '0.96rem' }}
                >
                  {isSubmitting ? (
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                  ) : (
                    <>
                      <Send size={18} />
                      <span>Send Message to Concierge</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
