import React from 'react';

/**
 * CSS-animated Loading Spinner.
 */
export function Spinner() {
  return (
    <div className="spinner-container">
      <div className="spinner" id="spinner-loader" aria-label="Loading content"></div>
      <p>Loading the finest curation...</p>
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton-img skeleton-pulse"></div>
      <div className="skeleton-body">
        <div className="skeleton-badge skeleton-pulse"></div>
        <div className="skeleton-title skeleton-pulse"></div>
        <div className="skeleton-text skeleton-pulse"></div>
        <div className="skeleton-footer">
          <div className="skeleton-price skeleton-pulse"></div>
          <div className="skeleton-rating skeleton-pulse"></div>
        </div>
      </div>
    </div>
  );
}

/**
 * Helper container representing a grid of skeleton loader cards.
 */
export function SkeletonGrid({ count = 8 }) {
  return (
    <div className="products-grid" id="skeleton-grid">
      {Array.from({ length: count }).map((_, idx) => (
        <SkeletonCard key={idx} />
      ))}
    </div>
  );
}
