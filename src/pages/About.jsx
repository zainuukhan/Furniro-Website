import React from 'react';
import './About.css';
import Footer from '../components/Footer';
import Navbar from '../components/Navbar';

export default function About() {
  return (
    <>
    <Navbar/>
    <div className="about-page">
      {/* Header Banner */}
      <div className="about-header">
        <h1 className="about-title">About</h1>
        <p className="about-breadcrumb">Home &gt; <span>About</span></p>
      </div>

      {/* Brand Story Section */}
      <section className="about-story-section">
        <div className="story-container">
          <div className="story-text">
            <span className="story-tag">Our Story</span>
            <h2>Crafting Spaces That Inspire Living</h2>
            <p>
              At Funiro, we believe that your home should be a reflection of your personality and a sanctuary of comfort. Founded with a vision to merge aesthetic elegance with functional daily living, our pieces are designed to elevate every corner of your room.
            </p>
            <p>
              From handcrafted wooden dining tables to contemporary oversized sofas, every piece in our collection undergoes rigorous craftsmanship to ensure longevity, quality, and timeless design.
            </p>
          </div>
          <div className="story-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80" 
              alt="Crafted modern interior" 
              className="story-img"
            />
          </div>
        </div>
      </section>

      {/* Feature Highlights Bar */}
      <section className="features-bar">
        <div className="features-container">
          <div className="feature-item">
            <div className="feature-icon">&#127942;</div>
            <div className="feature-info">
              <h4>High Quality</h4>
              <p>Crafted from top-tier materials</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">&#128737;</div>
            <div className="feature-info">
              <h4>Warranty Protection</h4>
              <p>Over 2 years of protection</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">&#128230;</div>
            <div className="feature-info">
              <h4>Free Shipping</h4>
              <p>Order over $150</p>
            </div>
          </div>

          <div className="feature-item">
            <div className="feature-icon">&#127911;</div>
            <div className="feature-info">
              <h4>24 / 7 Support</h4>
              <p>Dedicated support team</p>
            </div>
          </div>
        </div>
      </section>
    </div>
    <Footer/>
    </>
  );
}