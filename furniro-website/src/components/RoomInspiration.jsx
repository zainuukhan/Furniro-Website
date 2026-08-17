import React, { useState } from 'react';
import './RoomInspiration.css';

const slidesData = [
  {
    id: 1,
    number: '01',
    category: 'Bed Room',
    title: 'Inner Peace',
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    number: '02',
    category: 'Dining Room',
    title: 'Bright & Cozy',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    number: '03',
    category: 'Living Room',
    title: 'Modern Style',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    number: '04',
    category: 'Workspace',
    title: 'Focus Area',
    image: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=800&q=80',
  },
];

export default function RoomInspiration() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slidesData.length);
  };

  const handleDotClick = (index) => {
    setActiveIndex(index);
  };

  // Get current active slide and the next 2 slides for previewing
  const activeSlide = slidesData[activeIndex];
  const nextSlide = slidesData[(activeIndex + 1) % slidesData.length];
  const peekSlide = slidesData[(activeIndex + 2) % slidesData.length];

  return (
    <section className="inspiration-container">
      {/* Left Content Area */}
      <div className="inspiration-text-content">
        <h1 className="inspiration-title">
          50+ Beautiful rooms inspiration
        </h1>
        <p className="inspiration-description">
          Our designer already made a lot of beautiful prototype of rooms that inspire you
        </p>
        <button className="explore-btn">Explore More</button>
      </div>

      {/* Right Carousel Area */}
      <div className="inspiration-slider-wrapper">
        <div className="slider-viewport">
          {/* Active Primary Slide */}
          <div className="slide-card featured">
            <img src={activeSlide.image} alt={activeSlide.title} className="slide-image" />
            <div className="card-overlay-group">
              <div className="card-info-box">
                <span className="card-meta">
                  {activeSlide.number} <span className="meta-dash">—</span> {activeSlide.category}
                </span>
                <h3 className="card-title">{activeSlide.title}</h3>
              </div>
              <button className="card-arrow-btn" onClick={handleNext} aria-label="Next room detail">
                &#8594;
              </button>
            </div>
          </div>

          {/* Secondary Preview Slide */}
          <div className="slide-card secondary" onClick={handleNext}>
            <img src={nextSlide.image} alt={nextSlide.title} className="slide-image" />
          </div>

          {/* Peek Preview Slide (Right Edge Cutoff) */}
          <div className="slide-card peek">
            <img src={peekSlide.image} alt={peekSlide.title} className="slide-image" />
          </div>

          {/* Floating Next Button */}
          <button className="slider-nav-btn" onClick={handleNext} aria-label="Next slide">
            &#10095;
          </button>
        </div>

        {/* Carousel Dots Navigation */}
        <div className="slider-dots">
          {slidesData.map((_, index) => (
            <button
              key={index}
              aria-label={`Go to slide ${index + 1}`}
              className={`dot ${index === activeIndex ? 'active' : ''}`}
              onClick={() => handleDotClick(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}