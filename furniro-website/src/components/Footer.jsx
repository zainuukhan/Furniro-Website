import React, { useState } from 'react';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      alert(`Subscribed with: ${email}`);
      setEmail('');
    }
  };

  return (
    <footer className="footer-container">
      <div className="footer-content">
        {/* Brand Info & Address Column */}
        <div className="footer-col brand-col">
          <h2 className="footer-logo">Funiro.</h2>
          <address className="footer-address">
            400 University Drive Suite 200 Coral<br />
            Gables,<br />
            FL 33134 USA
          </address>
        </div>

        {/* Links Column */}
        <div className="footer-col">
          <span className="footer-heading">Links</span>
          <ul className="footer-nav">
            <li><a href="/">Home</a></li>
            <li><a href="/shop">Shop</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Help Column */}
        <div className="footer-col">
          <span className="footer-heading">Help</span>
          <ul className="footer-nav">
            <li><a href="#payment-options">Payment Options</a></li>
            <li><a href="#returns">Returns</a></li>
            <li><a href="#privacy-policies">Privacy Policies</a></li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="footer-col newsletter-col">
          <span className="footer-heading">Newsletter</span>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder="Enter Your Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="newsletter-input"
              required
            />
            <button type="submit" className="subscribe-btn">
              SUBSCRIBE
            </button>
          </form>
        </div>
      </div>

      {/* Footer Bottom Border / Copyright (Optional extra matching standard design) */}
      <div className="footer-bottom">
        <p>2023 Funiro. All rights reserved</p>
      </div>
    </footer>
  );
}