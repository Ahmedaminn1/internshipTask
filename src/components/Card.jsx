import React from 'react';

/**
 * Individual Product Card Component.
 * Wrapped in React.memo to prevent unnecessary re-renders.
 */
function Card({ product }) {
  const { title, price, category, image, rating } = product;

  return (
    <article className="product-card" id={`product-card-${product.id}`}>
      <div className="card-img-wrapper">
        <span className="card-badge">{category}</span>
        <img
          src={image}
          alt={title}
          className="product-card-img"
          loading="lazy"
        />
      </div>
      <div className="card-body">
        <span className="card-category">{category}</span>
        <h2 className="card-title" title={title}>
          {title}
        </h2>
        <div className="card-rating-price">
          <div className="card-rating" title={`${rating?.rate || 0} out of 5 stars`}>
            <svg
              className="star-icon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              width="14"
              height="14"
            >
              <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
            </svg>
            <span>{rating?.rate || 0}</span>
            <span className="rating-count">({rating?.count || 0})</span>
          </div>
          <div className="card-price">${price.toFixed(2)}</div>
        </div>
      </div>


      
      <div className="card-footer">
        <button
          type="button"
          className="buy-btn"
          id={`buy-btn-${product.id}`}
          onClick={() => alert(`"${title}" added to cart! (Demo)`)}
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
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          Add to Cart
        </button>
      </div>
    </article>
  );
}

export default React.memo(Card);
