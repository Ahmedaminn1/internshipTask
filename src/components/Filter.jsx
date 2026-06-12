import React, { memo } from 'react';

/**
 * Filter Component for product search, category selection, and sorting.
 * Wrapped in React.memo to prevent unnecessary re-renders when parent state changes.
 */ 
const Filter = memo(function Filter({
  searchQuery,
  onSearchChange,
  categories = [],
  selectedCategory,
  onSelectCategory,
  sortBy,
  onSortChange
}) {
  return (
    <div className="controls-container" id="dashboard-filters">
      {/* Search & Sort Row */}
      <div className="search-sort-bar">
        <div className="search-box-wrapper">
          <svg
            className="search-icon"
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          
          <input
            type="text"
            className="search-input"
            id="search-products-input"
            placeholder="Search by product name or description..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Search products"
          />

          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              id="clear-search-btn"
              onClick={() => onSearchChange('')}
              aria-label="Clear search query"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          )}
        </div>

        {/* Dropdown for sorting options */}
        <select
          className="sort-select"
          id="sort-products-select"
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          aria-label="Sort products"
        >
          <option value="default">Sort: Recommended</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating-desc">Rating: Highest Rated</option>
        </select>
      </div>

      {/* Category Scrolling Tabs */}
      <div className="categories-tabs" id="category-tabs-container">
        <button
          key="all"
          className={`category-pill ${selectedCategory === 'all' ? 'active' : ''}`}
          id="category-pill-all"
          onClick={() => onSelectCategory('all')}
        >
          All Categories
        </button>
        {categories.map((category) => (
          <button
            key={category}
            className={`category-pill ${selectedCategory === category ? 'active' : ''}`}
            id={`category-pill-${category.replace(/\s+/g, '-').replace(/'/g, '')}`}
            onClick={() => onSelectCategory(category)}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>
    </div>
  );
});

export default Filter;
