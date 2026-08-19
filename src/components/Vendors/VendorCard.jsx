import React from 'react';
import StarRating from '../UI/StarRating';
import { MapPin, Clock, ShoppingBag, Award, ArrowUpRight } from 'lucide-react';
import ImageWithFallback from '../UI/ImageWithFallback';

export default function VendorCard({ vendor, onSelectVendor, onViewVendorDetails }) {
  return (
    <div className="bakery-card h-100 position-relative">
      {/* Banner / Header Visual */}
      <div className="position-relative" style={{ height: '140px' }}>
        <ImageWithFallback
          src={vendor.banner}
          alt={vendor.name}
          aspectRatio="auto"
          className="w-100 h-100"
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(44,24,16,0.65) 100%)'
          }}
        />

        {/* Top Badge */}
        <div className="position-absolute top-0 start-0 m-3">
          <span className="bakery-badge badge-bestseller shadow-sm">
            <Award size={12} />
            {vendor.badge}
          </span>
        </div>

        {/* Established Tag */}
        <div className="position-absolute top-0 end-0 m-3">
          <span className="badge bg-dark bg-opacity-75 text-white" style={{ fontSize: '0.7rem' }}>
            Est. {vendor.established}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 d-flex flex-column flex-grow-1">
        {/* Vendor Logo Overlap & Title */}
        <div className="d-flex align-items-center gap-3 mb-2" style={{ marginTop: '-35px' }}>
          <div
            className="rounded-circle overflow-hidden bg-white shadow-sm flex-shrink-0"
            style={{ width: 56, height: 56, border: '3px solid #FFFFFF' }}
          >
            <img
              src={vendor.logo}
              alt={vendor.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <div className="pt-3">
            <h5 className="font-serif mb-0" style={{ fontSize: '1.18rem', fontWeight: 700 }}>
              {vendor.name}
            </h5>
            <span style={{ fontSize: '0.78rem', color: '#C87D38', fontWeight: 700 }}>
              {vendor.specialty}
            </span>
          </div>
        </div>

        {/* Rating & Location */}
        <div className="d-flex align-items-center justify-content-between my-2 pb-2 border-bottom" style={{ borderColor: 'rgba(74, 44, 23, 0.08)' }}>
          <StarRating rating={vendor.rating} reviewCount={vendor.reviewCount} size={14} />
          <div className="d-flex align-items-center gap-1 text-muted" style={{ fontSize: '0.78rem' }}>
            <MapPin size={13} color="#C87D38" />
            <span>{vendor.location}</span>
          </div>
        </div>

        {/* Short Bio */}
        <p className="small text-muted flex-grow-1 my-2" style={{ fontSize: '0.84rem', lineHeight: 1.45 }}>
          {vendor.bio}
        </p>

        {/* Delivery & Min Order Metrics */}
        <div className="d-flex align-items-center justify-content-between p-2 rounded-3 mb-3" style={{ background: 'var(--color-cream-subtle)', fontSize: '0.78rem' }}>
          <div className="d-flex align-items-center gap-1">
            <Clock size={13} color="#6B5E57" />
            <span>{vendor.deliveryTime}</span>
          </div>
          <div>
            <span className="text-muted">Min: </span>
            <span className="fw-bold">${vendor.minOrder.toFixed(2)}</span>
          </div>
          <div>
            <span className="text-muted">Courier: </span>
            <span className="fw-bold text-success">${vendor.deliveryFee.toFixed(2)}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="d-flex gap-2 mt-auto">
          <button
            onClick={() => onSelectVendor(vendor.id)}
            className="btn-bakery-primary flex-fill py-2 px-3"
            style={{ fontSize: '0.85rem' }}
            aria-label={`View products from ${vendor.name}`}
          >
            <ShoppingBag size={15} />
            <span>View Menu</span>
          </button>

          <button
            onClick={() => onViewVendorDetails(vendor)}
            className="btn-bakery-secondary py-2 px-3"
            style={{ fontSize: '0.85rem' }}
            aria-label={`Learn more about ${vendor.name}`}
          >
            <span>Story</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
