import React from 'react';
import ProductCard from '../components/ProductCard';
import './Shop.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import RoomInspiration from '../components/RoomInspiration';
import Hero from '../components/Hero';

const products = [
  {
    id: 1,
    name: 'Syltherine',
    subtitle: 'Stylish cafe chair',
    price: 'Rp 2.500.000',
    originalPrice: 'Rp 3.500.000',
    badge: '-30%',
    badgeType: 'discount',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 2,
    name: 'Leviosa',
    subtitle: 'Stylish cafe chair',
    price: 'Rp 2.500.000',
    originalPrice: null,
    badge: null,
    badgeType: null,
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 3,
    name: 'Lolito',
    subtitle: 'Luxury big sofa',
    price: 'Rp 7.000.000',
    originalPrice: 'Rp 14.000.000',
    badge: '-50%',
    badgeType: 'discount',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 4,
    name: 'Respira',
    subtitle: 'Outdoor bar table and stool',
    price: 'Rp 500.000',
    originalPrice: null,
    badge: 'New',
    badgeType: 'new',
    image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 5,
    name: 'Grifo',
    subtitle: 'Night lamp',
    price: 'Rp 1.500.000',
    originalPrice: null,
    badge: null,
    badgeType: null,
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 6,
    name: 'Muggo',
    subtitle: 'Small mug',
    price: 'Rp 150.000',
    originalPrice: null,
    badge: 'New',
    badgeType: 'new',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 7,
    name: 'Pingky',
    subtitle: 'Cute bed set',
    price: 'Rp 7.000.000',
    originalPrice: 'Rp 14.000.000',
    badge: '-50%',
    badgeType: 'discount',
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 8,
    name: 'Potty',
    subtitle: 'Minimalist flower pot',
    price: 'Rp 500.000',
    originalPrice: null,
    badge: 'New',
    badgeType: 'new',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=800&q=80',
  },
];

export default function Shop() {
  return (
    <>
    <Navbar/>
    <div className="shop-page">
      {/* Header Banner */}
      <div className="shop-header">
        <h1 className="shop-title">Shop</h1>
        <p className="shop-breadcrumb">Home &gt; <span>Shop</span></p>
      </div>

      {/* Main Shop Container */}
      <section className="shop-products-section">
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
    <RoomInspiration/>
    <Footer/>
    </>
  );
}