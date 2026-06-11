import React from 'react';

/**
 * Navbar / Header component.
 * @param {object} props
 * @param {number} props.productCount - Total number of products loaded.
 */
export default function Navbar({ productCount = 0 }) {
  return (
    <header className="navbar-container" id="app-header">
      <a href="/" className="brand-wrapper" id="nav-brand-link">
        <div className="brand-logo">A</div>
        <span className="brand-name">AuraMarket</span>
      </a>
      <div className="nav-stats" id="nav-item-count" title="Available products in store">
        <span>{productCount > 0 ? `${productCount} Items Available` : 'Connecting...'}</span>
      </div>
    </header>
  );
}
