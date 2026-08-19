import React, { useState } from 'react';
import { VENDORS } from '../../data/vendors';
import VendorCard from './VendorCard';
import VendorModal from './VendorModal';
import { ShieldCheck } from 'lucide-react';

export default function VendorSection({ onSelectVendor, onSelectProduct }) {
  const [activeVendorModal, setActiveVendorModal] = useState(null);

  const handleFilterVendor = (vendorId) => {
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
    <section id="vendors" className="py-5" style={{ background: 'var(--color-cream-subtle)' }}>
      <div className="container-xl">
        <div className="row align-items-end mb-5">
          <div className="col-lg-8">
            <span className="section-tag berry">Our Master Bakers</span>
            <h2 className="section-title">Independent Neighborhood Bakehouses</h2>
            <p className="section-subtitle mb-0">
              Each bakehouse in our collective is vetted for uncompromising ingredient standards, generational craft recipes, and morning-fresh oven dispatch.
            </p>
          </div>
          <div className="col-lg-4 text-lg-end mt-3 mt-lg-0">
            <div className="d-inline-flex align-items-center gap-2 p-2 px-3 rounded-pill bg-white shadow-sm border">
              <ShieldCheck size={18} color="#3E7249" />
              <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#2C1810' }}>
                100% Certified Master Kitchens
              </span>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {VENDORS.map((vendor) => (
            <div key={vendor.id} className="col-md-6 col-lg-4">
              <VendorCard
                vendor={vendor}
                onSelectVendor={handleFilterVendor}
                onViewVendorDetails={(v) => setActiveVendorModal(v)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Vendor Detail Modal */}
      {activeVendorModal && (
        <VendorModal
          vendor={activeVendorModal}
          onClose={() => setActiveVendorModal(null)}
          onSelectProduct={onSelectProduct}
          onFilterByVendor={handleFilterVendor}
        />
      )}
    </section>
  );
}
