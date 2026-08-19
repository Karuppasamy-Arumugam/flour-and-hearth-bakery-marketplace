import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../../data/products';
import ProductFilter from './ProductFilter';
import ProductGrid from './ProductGrid';
import ActiveFilters from './ActiveFilters';
import ProductDetailModal from '../ProductDetails/ProductDetailModal';
import { Search, SlidersHorizontal, ArrowUpDown, X } from 'lucide-react';

export default function ProductSection({
  filters,
  onFilterChange,
  onResetFilters,
  onSelectVendor,
  favoriteIds
}) {
  const [sortOption, setSortOption] = useState('recommended');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Filter & Search Engine
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // 1. Text Search (Name, description, vendor, category, ingredients)
      if (filters.search && filters.search.trim() !== '') {
        const q = filters.search.toLowerCase().trim();
        const matchesName = product.name.toLowerCase().includes(q);
        const matchesDesc = product.description.toLowerCase().includes(q);
        const matchesVendor = product.vendorName.toLowerCase().includes(q);
        const matchesCat = product.categoryName.toLowerCase().includes(q);
        const matchesIngredients = product.ingredients?.some(i => i.toLowerCase().includes(q));

        if (!matchesName && !matchesDesc && !matchesVendor && !matchesCat && !matchesIngredients) {
          return false;
        }
      }

      // 2. Category
      if (filters.category && filters.category !== 'all') {
        if (product.category !== filters.category) return false;
      }

      // 3. Vendor
      if (filters.vendor && filters.vendor !== 'all') {
        if (product.vendorId !== filters.vendor) return false;
      }

      // 4. Favorites Only
      if (filters.onlyFavorites) {
        if (!favoriteIds.includes(product.id)) return false;
      }

      // 5. Dietary Flags
      if (filters.dietary) {
        if (filters.dietary.isVegetarian && !product.dietary?.isVegetarian) return false;
        if (filters.dietary.isVegan && !product.dietary?.isVegan) return false;
        if (filters.dietary.isGlutenFree && !product.dietary?.isGlutenFree) return false;
        if (filters.dietary.isNutFree && !product.dietary?.isNutFree) return false;
        if (filters.dietary.isEggless && !product.dietary?.isEggless) return false;
        if (filters.dietary.isSugarFree && !product.dietary?.isSugarFree) return false;
      }

      // 6. Max Price
      if (product.price > filters.maxPrice) return false;

      // 7. Min Rating
      if (filters.minRating > 0 && product.rating < filters.minRating) return false;

      // 8. Availability
      if (filters.availability && filters.availability !== 'all') {
        if (product.stockStatus !== filters.availability) return false;
      }

      return true;
    });
  }, [filters, favoriteIds]);

  // Sorting Engine
  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    switch (sortOption) {
      case 'rating-desc':
        return list.sort((a, b) => b.rating - a.rating);
      case 'price-asc':
        return list.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return list.sort((a, b) => b.price - a.price);
      case 'name-asc':
        return list.sort((a, b) => a.name.localeCompare(b.name));
      case 'recommended':
      default:
        // Prioritize Bestsellers and High Ratings
        return list.sort((a, b) => {
          if (a.badge === 'Bestseller' && b.badge !== 'Bestseller') return -1;
          if (b.badge === 'Bestseller' && a.badge !== 'Bestseller') return 1;
          return b.rating - a.rating;
        });
    }
  }, [filteredProducts, sortOption]);

  return (
    <section id="products" className="py-5" style={{ background: '#FFFFFF' }}>
      <div className="container-xl">
        {/* Section Header */}
        <div className="d-flex flex-column flex-md-row md-align-items-end justify-content-between mb-4">
          <div>
            <span className="section-tag">Fresh Daily Dispatch</span>
            <h2 className="section-title mb-1">Our Artisan Bakehouse Catalog</h2>
            <p className="text-muted mb-0" style={{ fontSize: '0.98rem' }}>
              Showing <strong className="text-dark">{sortedProducts.length}</strong> fresh bakes from 6 local master kitchens
            </p>
          </div>
        </div>

        {/* Top Controls: Search Bar + Sort Dropdown + Mobile Filter Trigger */}
        <div className="p-3 p-md-4 rounded-4 bg-light mb-4 border" style={{ borderColor: 'var(--color-border)' }}>
          <div className="row g-3 align-items-center">
            {/* Search Input */}
            <div className="col-12 col-md-6 col-lg-7">
              <div className="position-relative">
                <input
                  type="text"
                  value={filters.search}
                  onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
                  placeholder="Filter by product name, ingredient (e.g. sourdough, valrhona, tahini)..."
                  className="form-control rounded-pill ps-5 pe-5 py-2"
                  style={{ fontSize: '0.9rem', borderColor: 'var(--color-border)' }}
                  aria-label="Search catalog items"
                />
                <Search size={18} color="#C87D38" className="position-absolute top-50 start-0 translate-middle-y ms-3" />
                {filters.search && (
                  <button
                    type="button"
                    onClick={() => onFilterChange({ ...filters, search: '' })}
                    className="btn btn-link p-0 text-muted position-absolute top-50 end-0 translate-middle-y me-3"
                    aria-label="Clear search input"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>

            {/* Sort Dropdown */}
            <div className="col-8 col-md-4 col-lg-3">
              <div className="d-flex align-items-center gap-2">
                <ArrowUpDown size={16} color="#6B5E57" className="flex-shrink-0" />
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="form-select rounded-pill py-2"
                  style={{ fontSize: '0.85rem' }}
                  aria-label="Sort product catalog"
                >
                  <option value="recommended">Recommended & Bestsellers</option>
                  <option value="rating-desc">Highest Rated (★ 5.0)</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Alphabetical (A - Z)</option>
                </select>
              </div>
            </div>

            {/* Mobile Filter Toggle Button */}
            <div className="col-4 col-md-2 col-lg-2 text-end d-lg-none">
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="btn btn-dark rounded-pill w-100 py-2 d-flex align-items-center justify-content-center gap-1"
                style={{ fontSize: '0.85rem' }}
              >
                <SlidersHorizontal size={15} />
                <span>Filters</span>
              </button>
            </div>
          </div>
        </div>

        {/* Active Filter Chips */}
        <ActiveFilters
          filters={filters}
          onFilterChange={onFilterChange}
          onResetFilters={onResetFilters}
        />

        {/* Main Grid & Desktop Sidebar Layout */}
        <div className="row g-4">
          {/* Desktop Filter Sidebar */}
          <div className="col-lg-3 d-none d-lg-block">
            <ProductFilter
              filters={filters}
              onFilterChange={onFilterChange}
              onResetFilters={onResetFilters}
            />
          </div>

          {/* Products Grid */}
          <div className="col-lg-9">
            <ProductGrid
              products={sortedProducts}
              onSelectProduct={(p) => setSelectedProduct(p)}
              onFilterByVendor={onSelectVendor}
              onResetFilters={onResetFilters}
            />
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer Modal */}
      {mobileFiltersOpen && (
        <div
          className="modal fade show d-block d-lg-none"
          tabIndex="-1"
          role="dialog"
          aria-modal="true"
          style={{ backgroundColor: 'rgba(44, 24, 16, 0.65)', backdropFilter: 'blur(5px)', zIndex: 1060 }}
        >
          <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content modal-content-custom">
              <div className="modal-header bg-light p-3">
                <h5 className="modal-title font-serif fw-bold mb-0">Filter Catalog</h5>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="btn-icon-round"
                  style={{ width: 32, height: 32 }}
                  aria-label="Close filters"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="modal-body p-3">
                <ProductFilter
                  filters={filters}
                  onFilterChange={onFilterChange}
                  onResetFilters={onResetFilters}
                />
              </div>
              <div className="modal-footer bg-light p-3">
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="btn-bakery-primary w-100 py-2"
                >
                  View {sortedProducts.length} Results
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Product Details Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onSelectProduct={(p) => setSelectedProduct(p)}
          onFilterByVendor={onSelectVendor}
        />
      )}
    </section>
  );
}
