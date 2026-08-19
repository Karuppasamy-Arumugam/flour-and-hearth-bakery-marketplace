import React from 'react';
import { Star } from 'lucide-react';

export default function StarRating({ rating, reviewCount, showCount = true, size = 15 }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.4;
  const emptyStars = Math.max(0, 5 - fullStars - (hasHalfStar ? 1 : 0));

  return (
    <div className="d-inline-flex align-items-center gap-1" aria-label={`Rating: ${rating} out of 5 stars`}>
      <div className="d-inline-flex align-items-center" style={{ color: '#D4A319' }}>
        {[...Array(fullStars)].map((_, i) => (
          <Star key={`full-${i}`} size={size} fill="#D4A319" stroke="#D4A319" />
        ))}
        {hasHalfStar && (
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <Star size={size} stroke="#D4A319" fill="none" />
            <div style={{ position: 'absolute', top: 0, left: 0, width: '50%', overflow: 'hidden' }}>
              <Star size={size} fill="#D4A319" stroke="#D4A319" />
            </div>
          </div>
        )}
        {[...Array(emptyStars)].map((_, i) => (
          <Star key={`empty-${i}`} size={size} stroke="#D9CBBE" fill="none" />
        ))}
      </div>
      <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#2C1810', marginLeft: '2px' }}>
        {rating.toFixed(2)}
      </span>
      {showCount && reviewCount !== undefined && (
        <span style={{ fontSize: '0.78rem', color: '#6B5E57' }}>
          ({reviewCount})
        </span>
      )}
    </div>
  );
}
