import React from 'react';
import { CATEGORIES } from '../../data/categories';
import { VENDORS } from '../../data/vendors';
import { Filter, RotateCcw, Check, Heart } from 'lucide-react';

export default function ProductFilter({
  filters,
  onFilterChange,
  onResetFilters
}) {
  const dietaryOptions = [
    { key: 'isVegetarian', label: 'Vegetarian' },
    { key: 'isVegan', label: '100% Vegan' },
    { key: 'isGlutenFree', label: 'Gluten-Free' },
    { key: 'isNutFree', label: 'Nut-Free' },
    { key: 'isEggless', label: 'Eggless' },
    { key: 'isSugarFree', label: 'Sugar-Free / Keto' },
  ];

  const handleDietaryToggle = (key) => {
    onFilterChange({
      ...filters,
      dietary: {
        ...filters.dietary,
        [key]: !filters.dietary[key]
      }
    });
  };

  return (
    <div className="p-4 rounded-4 bg-white border shadow-sm" style={{ borderColor: 'var(--color-border)' }}>
      {/* Header */}
      <div className="d-flex align-items-center justify-content-between pb-3 mb-3 border-bottom" style={{ borderColor: 'var(--color-border)' }}>
        <div className="d-flex align-items-center gap-2">
          <Filter size={18} color="#C87D38" />
          <h5 className="font-serif mb-0 fw-bold" style={{ fontSize: '1.15rem' }}>Filters</h5>
        </div>
        <button
          onClick={onResetFilters}
          className="btn btn-sm btn-link text-decoration-none p-0 d-flex align-items-center gap-1 text-muted"
          style={{ fontSize: '0.78rem' }}
          title="Reset all applied filters"
        >
          <RotateCcw size={13} />
          <span>Clear All</span>
        </button>
      </div>

      {/* 1. Only Favorites Toggle */}
      <div className="mb-4">
        <label
          className="d-flex align-items-center justify-content-between p-2 px-3 rounded-3 cursor-pointer"
          style={{
            background: filters.onlyFavorites ? 'var(--color-berry-light)' : 'var(--color-cream-subtle)',
            border: filters.onlyFavorites ? '1px solid var(--color-berry)' : '1px solid var(--color-border)',
            cursor: 'pointer'
          }}
        >
          <div className="d-flex align-items-center gap-2">
            <Heart size={16} color="#9C2A44" fill={filters.onlyFavorites ? '#9C2A44' : 'none'} />
            <span style={{ fontSize: '0.86rem', fontWeight: 600, color: filters.onlyFavorites ? '#9C2A44' : '#2C1810' }}>
              My Saved Favorites
            </span>
          </div>
          <input
            type="checkbox"
            className="form-check-input mt-0"
            checked={filters.onlyFavorites}
            onChange={(e) => onFilterChange({ ...filters, onlyFavorites: e.target.checked })}
          />
        </label>
      </div>

      {/* 2. Categories */}
      <div className="mb-4">
        <label className="form-label fw-bold text-dark mb-2" style={{ fontSize: '0.88rem' }}>
          Category
        </label>
        <div className="d-flex flex-column gap-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onFilterChange({ ...filters, category: cat.id })}
              className={`btn btn-sm text-start py-2 px-2 rounded-3 border-0 d-flex align-items-center justify-content-between ${
                filters.category === cat.id ? 'fw-bold' : 'text-muted'
              }`}
              style={{
                fontSize: '0.82rem',
                backgroundColor: filters.category === cat.id ? 'var(--color-caramel-light)' : 'transparent',
                color: filters.category === cat.id ? 'var(--color-caramel-hover)' : '#5C4E47'
              }}
            >
              <span>{cat.name}</span>
              {filters.category === cat.id && <Check size={14} color="#C87D38" />}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Bakery Vendors */}
      <div className="mb-4">
        <label className="form-label fw-bold text-dark mb-2" style={{ fontSize: '0.88rem' }}>
          Artisan Bakehouse
        </label>
        <select
          value={filters.vendor}
          onChange={(e) => onFilterChange({ ...filters, vendor: e.target.value })}
          className="form-select form-select-sm rounded-3"
          style={{ fontSize: '0.84rem' }}
          aria-label="Select vendor filter"
        >
          <option value="all">All 6 Bakeries</option>
          {VENDORS.map((v) => (
            <option key={v.id} value={v.id}>
              {v.name} ({v.rating}★)
            </option>
          ))}
        </select>
      </div>

      {/* 4. Dietary Preferences */}
      <div className="mb-4">
        <label className="form-label fw-bold text-dark mb-2" style={{ fontSize: '0.88rem' }}>
          Dietary Needs
        </label>
        <div className="d-flex flex-column gap-2">
          {dietaryOptions.map((opt) => (
            <div key={opt.key} className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                id={`dietary-${opt.key}`}
                checked={!!filters.dietary[opt.key]}
                onChange={() => handleDietaryToggle(opt.key)}
              />
              <label
                className="form-check-label user-select-none"
                htmlFor={`dietary-${opt.key}`}
                style={{ fontSize: '0.82rem', color: '#2C1810' }}
              >
                {opt.label}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Max Price Slider */}
      <div className="mb-4">
        <div className="d-flex justify-content-between align-items-center mb-1">
          <label className="form-label fw-bold text-dark mb-0" style={{ fontSize: '0.88rem' }}>
            Max Price
          </label>
          <span className="fw-bold" style={{ fontSize: '0.9rem', color: '#C87D38' }}>
            ${filters.maxPrice}
          </span>
        </div>
        <input
          type="range"
          className="form-range"
          min="5"
          max="60"
          step="1"
          value={filters.maxPrice}
          onChange={(e) => onFilterChange({ ...filters, maxPrice: Number(e.target.value) })}
          aria-label="Filter maximum price"
        />
        <div className="d-flex justify-content-between text-muted" style={{ fontSize: '0.72rem' }}>
          <span>$5</span>
          <span>$60+</span>
        </div>
      </div>

      {/* 6. Minimum Rating */}
      <div className="mb-4">
        <label className="form-label fw-bold text-dark mb-2" style={{ fontSize: '0.88rem' }}>
          Minimum Rating
        </label>
        <div className="d-flex gap-2">
          {[0, 4.8, 4.9, 4.95].map((rate) => (
            <button
              key={rate}
              type="button"
              onClick={() => onFilterChange({ ...filters, minRating: rate })}
              className={`btn btn-sm flex-fill rounded-3 py-1 ${
                filters.minRating === rate ? 'btn-dark' : 'btn-outline-secondary'
              }`}
              style={{ fontSize: '0.76rem', fontWeight: 600 }}
            >
              {rate === 0 ? 'Any' : `${rate}★`}
            </button>
          ))}
        </div>
      </div>

      {/* 7. Availability / Batch */}
      <div className="mb-2">
        <label className="form-label fw-bold text-dark mb-2" style={{ fontSize: '0.88rem' }}>
          Availability
        </label>
        <select
          value={filters.availability}
          onChange={(e) => onFilterChange({ ...filters, availability: e.target.value })}
          className="form-select form-select-sm rounded-3"
          style={{ fontSize: '0.84rem' }}
          aria-label="Filter by availability"
        >
          <option value="all">All Batches</option>
          <option value="in_stock">In Stock Fresh</option>
          <option value="limited_batch">Limited Artisan Run</option>
        </select>
      </div>
    </div>
  );
}
