import React from 'react';
import ProductCard from './ProductCard';
import { UtensilsCrossed, RotateCcw } from 'lucide-react';

export default function ProductGrid({
  products,
  onSelectProduct,
  onFilterByVendor,
  onResetFilters
}) {
  if (products.length === 0) {
    return (
      <div
        className="text-center py-5 px-4 rounded-4 bg-white border my-3"
        style={{ borderColor: 'var(--color-border)' }}
      >
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            background: 'var(--color-cream-subtle)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1rem'
          }}
        >
          <UtensilsCrossed size={32} color="#C87D38" />
        </div>
        <h4 className="font-serif mb-2">No matching artisan bakes found</h4>
        <p className="text-muted mx-auto mb-4" style={{ maxWidth: '420px', fontSize: '0.92rem' }}>
          We couldn't find any pastries or breads matching your exact combination of search terms and filters. Try clearing some dietary tags or expanding your price range.
        </p>
        <button
          onClick={onResetFilters}
          className="btn-bakery-primary py-2 px-4"
          style={{ fontSize: '0.9rem' }}
        >
          <RotateCcw size={16} />
          <span>Reset All Filters</span>
        </button>
      </div>
    );
  }

  return (
    <div className="row g-3 g-md-4">
      {products.map((product) => (
        <div key={product.id} className="col-12 col-sm-6 col-lg-6 col-xl-4">
          <ProductCard
            product={product}
            onSelectProduct={onSelectProduct}
            onFilterByVendor={onFilterByVendor}
          />
        </div>
      ))}
    </div>
  );
}
