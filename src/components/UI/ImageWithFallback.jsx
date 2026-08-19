import React, { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

export default function ImageWithFallback({
  src,
  alt = 'Bakery Product',
  className = '',
  aspectRatio = '4/3',
  title = '',
  category = ''
}) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  if (hasError || !src) {
    return (
      <div
        className={`d-flex flex-column align-items-center justify-content-center text-center p-3 ${className}`}
        style={{
          aspectRatio,
          background: 'linear-gradient(135deg, #FBF0E4 0%, #F5E5D5 100%)',
          color: '#C87D38',
          borderBottom: '1px solid rgba(74, 44, 23, 0.08)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            background: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(200, 125, 56, 0.2)',
            marginBottom: '0.5rem'
          }}
        >
          <UtensilsCrossed size={24} color="#C87D38" />
        </div>
        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#2C1810', maxWidth: '85%' }} className="text-truncate">
          {title || alt}
        </span>
        {category && (
          <span style={{ fontSize: '0.72rem', color: '#6B5E57' }}>
            {category}
          </span>
        )}
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', overflow: 'hidden', aspectRatio }} className={className}>
      {isLoading && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(135deg, #FAF3EB 0%, #F4E7DA 100%)',
            zIndex: 1,
            animation: 'pulse-badge 1.5s infinite'
          }}
        />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setIsLoading(false)}
        onError={() => setHasError(true)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
          transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      />
    </div>
  );
}
