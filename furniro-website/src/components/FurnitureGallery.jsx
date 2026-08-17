import React from 'react';
import './FurnitureGallery.css';

const galleryImages = [
  // Left Column Images
  {
    id: 1,
    url: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80',
    alt: 'Shelf organizer',
    position: 'top-left-edge',
  },
  {
    id: 2,
    url: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80',
    alt: 'Workspace with laptop and radio',
    position: 'top-left-wide',
  },
  {
    id: 3,
    url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80',
    alt: 'Yellow velvet chair',
    position: 'bottom-left-small',
  },
  {
    id: 4,
    url: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80',
    alt: 'Vase on stool setup',
    position: 'bottom-left-wide',
  },

  // Center Image
  {
    id: 5,
    url: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80',
    alt: 'Dining setup with chandelier',
    position: 'center-tall',
  },

  // Right Column Images
  {
    id: 6,
    url: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80',
    alt: 'Modern cozy bedroom',
    position: 'top-right-wide',
  },
  {
    id: 7,
    url: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=800&q=80',
    alt: 'Brick wall dining table',
    position: 'top-right-tall',
  },
  {
    id: 8,
    url: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80',
    alt: 'Minimal frame decor',
    position: 'bottom-right-small',
  },
  {
    id: 9,
    url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    alt: 'Kitchen back-splash shelf',
    position: 'bottom-right-wide',
  },
];

export default function FurnitureGallery() {
  return (
    <section className="gallery-section">
      {/* Header Info */}
      <div className="gallery-header">
        <p className="gallery-subtitle">Share your setup with</p>
        <h2 className="gallery-title">#FuniroFurniture</h2>
      </div>

      {/* Grid Container */}
      <div className="gallery-grid-wrapper">
        <div className="gallery-grid">
          {galleryImages.map((img) => (
            <div key={img.id} className={`gallery-item ${img.position}`}>
              <img src={img.url} alt={img.alt} className="gallery-img" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}