import React from 'react';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { name, subtitle, price, originalPrice, badge, badgeType, image } = product;

  return (
    <div className="product-card">
      {/* Image Container */}
      <div className="product-image-container">
        <img src={image} alt={name} className="product-image" />

        {/* Badges */}
        {badge && (
          <span className={`product-badge ${badgeType === 'discount' ? 'badge-discount' : 'badge-new'}`}>
            {badge}
          </span>
        )}

        {/* Hover Overlay */}
        <div className="product-overlay">
          <button className="add-to-cart-btn">Add to cart</button>
          <div className="overlay-actions">
            <button className="action-btn">
              <span className="action-icon">&#10548;</span> Share
            </button>
            <button className="action-btn">
              <span className="action-icon">&#8646;</span> Compare
            </button>
            <button className="action-btn">
              <span className="action-icon">&#9825;</span> Like
            </button>
          </div>
        </div>
      </div>

      {/* Product Information */}
      <div className="product-info">
        <h3 className="product-title">{name}</h3>
        <p className="product-subtitle">{subtitle}</p>
        <div className="product-price-container">
          <span className="product-price">{price}</span>
          {originalPrice && <span className="product-original-price">{originalPrice}</span>}
        </div>
      </div>
    </div>
  );
}