import React from 'react';
import { X } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { VENDORS } from '../../data/vendors';

export default function ActiveFilters({ filters, onFilterChange, onResetFilters }) {
  const activeChips = [];

  // Category
  if (filters.category && filters.category !== 'all') {
    const cat = CATEGORIES.find(c => c.id === filters.category);
    if (cat) {
      activeChips.push({
        id: 'category',
        label: `Category: ${cat.name}`,
        onRemove: () => onFilterChange({ ...filters, category: 'all' })
      });
    }
  }

  // Vendor
  if (filters.vendor && filters.vendor !== 'all') {
    const v = VENDORS.find(ven => ven.id === filters.vendor);
    if (v) {
      activeChips.push({
        id: 'vendor',
        label: `Baker: ${v.shortName}`,
        onRemove: () => onFilterChange({ ...filters, vendor: 'all' })
      });
    }
  }

  // Search
  if (filters.search && filters.search.trim()) {
    activeChips.push({
      id: 'search',
      label: `"${filters.search}"`,
      onRemove: () => onFilterChange({ ...filters, search: '' })
    });
  }

  // Favorites
  if (filters.onlyFavorites) {
    activeChips.push({
      id: 'favorites',
      label: 'Favorites Only',
      onRemove: () => onFilterChange({ ...filters, onlyFavorites: false })
    });
  }

  // Dietary
  const dietaryNames = {
    isVegetarian: 'Vegetarian',
    isVegan: 'Vegan',
    isGlutenFree: 'Gluten-Free',
    isNutFree: 'Nut-Free',
    isEggless: 'Eggless',
    isSugarFree: 'Sugar-Free'
  };

  Object.entries(filters.dietary).forEach(([key, val]) => {
    if (val) {
      activeChips.push({
        id: `dietary-${key}`,
        label: dietaryNames[key] || key,
        onRemove: () => onFilterChange({
          ...filters,
          dietary: { ...filters.dietary, [key]: false }
        })
      });
    }
  });

  // Max Price
  if (filters.maxPrice < 60) {
    activeChips.push({
      id: 'price',
      label: `Under $${filters.maxPrice}`,
      onRemove: () => onFilterChange({ ...filters, maxPrice: 60 })
    });
  }

  // Min Rating
  if (filters.minRating > 0) {
    activeChips.push({
      id: 'rating',
      label: `${filters.minRating}★ or higher`,
      onRemove: () => onFilterChange({ ...filters, minRating: 0 })
    });
  }

  // Availability
  if (filters.availability && filters.availability !== 'all') {
    activeChips.push({
      id: 'availability',
      label: filters.availability === 'in_stock' ? 'In Stock' : 'Limited Run',
      onRemove: () => onFilterChange({ ...filters, availability: 'all' })
    });
  }

  if (activeChips.length === 0) return null;

  return (
    <div className="d-flex flex-wrap align-items-center gap-2 mb-4">
      <span className="small text-muted fw-bold" style={{ fontSize: '0.78rem' }}>
        Active Filters:
      </span>
      {activeChips.map((chip) => (
        <span
          key={chip.id}
          className="badge rounded-pill bg-white text-dark border d-inline-flex align-items-center gap-1 py-2 px-3 shadow-sm"
          style={{ fontSize: '0.78rem', borderColor: 'var(--color-border)' }}
        >
          <span>{chip.label}</span>
          <button
            type="button"
            onClick={chip.onRemove}
            className="btn btn-link p-0 border-0 text-muted ms-1"
            style={{ display: 'inline-flex', alignItems: 'center', lineHeight: 1 }}
            aria-label={`Remove filter ${chip.label}`}
          >
            <X size={13} />
          </button>
        </span>
      ))}
      <button
        onClick={onResetFilters}
        className="btn btn-sm btn-link p-0 text-danger text-decoration-none fw-bold ms-2"
        style={{ fontSize: '0.78rem' }}
      >
        Clear All
      </button>
    </div>
  );
}
