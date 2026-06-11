import React, { useState, useMemo, useEffect } from 'react';
import useFetch from '../hooks/useFetch';
import { fetchProducts, fetchCategories } from '../Services/api';
import { SkeletonGrid } from '../components/Loader';
import Filter from '../components/Filter';
import Card from '../components/Card';

/**
 * Home page dashboard coordinating data fetching and state orchestration.
 */
export default function Home({ onProductsLoaded }) {
  // 1. State declarations
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  // 2. Fetch products and categories
  const {
    data: products,
    loading: loadingProducts,
    error: errorProducts,
    refetch: refetchProducts
  } = useFetch(fetchProducts);

  const {
    data: categories,
    loading: loadingCategories,
    error: errorCategories
  } = useFetch(fetchCategories);

  // Notify parent App component of product count for Navbar
  useEffect(() => {
    if (products) {
      onProductsLoaded(products.length);
    } else {
      onProductsLoaded(0);
    }
  }, [products, onProductsLoaded]);

  // Dynamic document title based on active category
  useEffect(() => {
    if (selectedCategory !== 'all') {
      const formattedCat = selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1);
      document.title = `AuraMarket | ${formattedCat}`;
    } else {
      document.title = 'AuraMarket | Premium Curated Products';
    }
  }, [selectedCategory]);

  // 3. Filter and Sort logic - optimized with useMemo to prevent unnecessary calculations
  const filteredAndSortedProducts = useMemo(() => {
    if (!products) return [];

    return products
      .filter((product) => {
        const titleMatch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
        const descMatch = product.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesSearch = titleMatch || descMatch;

        const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;

        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating-desc') return b.rating.rate - a.rating.rate;
        return 0; // Default sorting
      });
  }, [products, searchQuery, selectedCategory, sortBy]);

  // Reset helper
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSortBy('default');
  };

  // 4. Render Layout
  return (
    <main id="main-content" style={{ flexGrow: 1 }}>
      {/* Hero Banner Section */}
      <section className="hero-banner" id="hero-section">
        <h1 className="hero-title">Curated Elegance, Tailored for You</h1>
        <p className="hero-subtitle">
          Experience AuraMarket: explore our premium catalog, refine by categories, and find exactly what matches your style.
        </p>
      </section>

      {/* Filters & Control bar */}
      <Filter
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        categories={categories || []}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {/* Products Display Container */}
      <section className="products-wrapper" id="products-listing">
        {loadingProducts ? (
          <SkeletonGrid count={8} />
        ) : errorProducts ? (
          <div className="state-container" id="error-state">
            <div className="state-icon-wrapper">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="12"></line>
                <line x1="12" y1="16" x2="12.01" y2="16"></line>
              </svg>
            </div>
            <h3 className="state-title">Unable to load catalog</h3>
            <p className="state-desc">
              We encountered an issue communicating with the server: {errorProducts}. Please check your connection and try again.
            </p>
            <button
              type="button"
              className="btn-primary"
              id="retry-fetch-btn"
              onClick={refetchProducts}
            >
              Retry Connection
            </button>
          </div>
        ) : filteredAndSortedProducts.length === 0 ? (
          <div className="state-container" id="empty-state">
            <div className="state-icon-wrapper">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                <line x1="8" y1="11" x2="14" y2="11"></line>
              </svg>
            </div>
            <h3 className="state-title">No matching products</h3>
            <p className="state-desc">
              We couldn't find any items matching "{searchQuery}" in category "{selectedCategory}". Try refining your search query or reset filters.
            </p>
            <button
              type="button"
              className="btn-primary"
              id="reset-filters-btn"
              onClick={handleResetFilters}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="products-grid" id="products-grid-list">
            {filteredAndSortedProducts.map((product) => (
              <Card key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
