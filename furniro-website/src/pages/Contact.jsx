import React, { useState } from 'react';
import './Contact.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your message has been sent.`);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <>
    <Navbar/>
    <div className="contact-page">
      {/* Header Banner */}
      <div className="contact-header">
        <h1 className="contact-title">Contact</h1>
        <p className="contact-breadcrumb">Home &gt; <span>Contact</span></p>
      </div>

      {/* Main Form Section */}
      <section className="contact-section">
        <div className="contact-intro">
          <h2>Get In Touch With Us</h2>
          <p>
            For more information about our products & services, please feel free to drop us
            an email. Our team is always here to help you out!
          </p>
        </div>

        <div className="contact-content">
          {/* Contact Information Column */}
          <div className="contact-info-col">
            <div className="info-item">
              <div className="info-icon">&#128205;</div>
              <div className="info-details">
                <h3>Address</h3>
                <p>236 5th SE Avenue, New York NY10000, United States</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">&#128222;</div>
              <div className="info-details">
                <h3>Phone</h3>
                <p>Mobile: +(84) 546-6789</p>
                <p>Hotline: +(84) 456-6789</p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon">&#128336;</div>
              <div className="info-details">
                <h3>Working Time</h3>
                <p>Monday–Friday: 9:00 - 22:00</p>
                <p>Saturday–Sunday: 9:00 - 21:00</p>
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Abc"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Abc@def.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="This is an optional"
                value={formData.subject}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Hi! I'd like to ask about..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="contact-submit-btn">
              Submit
            </button>
          </form>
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