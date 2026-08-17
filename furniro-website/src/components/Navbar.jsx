import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  UserRound,
  Search,
  Heart,
  ShoppingCart,
  X,
  Trash2,
} from "lucide-react";
import "./Navbar.css";

const Navbar = () => {
  // Toggle states for Modals and Drawers
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Search input state
  const [searchQuery, setSearchQuery] = useState("");

  // Close all open popups
  const closeAll = () => {
    setIsAccountOpen(false);
    setIsSearchOpen(false);
    setIsWishlistOpen(false);
    setIsCartOpen(false);
  };

  const toggleModal = (modalSetter, currentState) => {
    closeAll();
    modalSetter(!currentState);
  };

  return (
    <>
      <header className="navbar">
        <div className="navbar-container">
          {/* Logo */}
          <Link to="/" className="logo">
            <div className="logo-mark">
              <span className="logo-line logo-line-1" />
              <span className="logo-line logo-line-2" />
              <span className="logo-line logo-line-3" />
            </div>
            <span className="logo-text">Furniro</span>
          </Link>

          {/* Navigation */}
          <nav className="nav-links">
            <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
              Home
            </NavLink>
            <NavLink to="/shop" className={({ isActive }) => (isActive ? "active" : "")}>
              Shop
            </NavLink>
            <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>
              About
            </NavLink>
            <NavLink to="/contact" className={({ isActive }) => (isActive ? "active" : "")}>
              Contact
            </NavLink>
          </nav>

          {/* Actions */}
          <div className="nav-actions">
            {/* Account Icon */}
            <button
              aria-label="Account"
              onClick={() => toggleModal(setIsAccountOpen, isAccountOpen)}
            >
              <UserRound size={20} strokeWidth={1.8} />
            </button>

            {/* Search Icon */}
            <button
              aria-label="Search"
              onClick={() => toggleModal(setIsSearchOpen, isSearchOpen)}
            >
              <Search size={21} strokeWidth={1.8} />
            </button>

            {/* Wishlist Icon */}
            <button
              aria-label="Wishlist"
              className="badge-button"
              onClick={() => toggleModal(setIsWishlistOpen, isWishlistOpen)}
            >
              <Heart size={21} strokeWidth={1.8} />
              <span className="badge">0</span>
            </button>

            {/* Cart Icon */}
            <button
              aria-label="Cart"
              className="badge-button"
              onClick={() => toggleModal(setIsCartOpen, isCartOpen)}
            >
              <ShoppingCart size={21} strokeWidth={1.8} />
              <span className="badge">2</span>
            </button>
          </div>
        </div>
      </header>

      {/* ================= ACCOUNT POPOVER ================= */}
      {isAccountOpen && (
        <div className="popover-panel account-panel">
          <div className="popover-header">
            <h4>My Account</h4>
            <button onClick={() => setIsAccountOpen(false)}>
              <X size={18} />
            </button>
          </div>
          <div className="popover-body">
            <p>Welcome to Furniro</p>
            <button className="primary-btn">Sign In / Register</button>
            <ul className="account-links">
              <li><Link to="/orders" onClick={closeAll}>My Orders</Link></li>
              <li><Link to="/profile" onClick={closeAll}>Account Settings</Link></li>
            </ul>
          </div>
        </div>
      )}

      {/* ================= SEARCH DROPDOWN ================= */}
      {isSearchOpen && (
        <div className="popover-panel search-panel">
          <div className="search-bar-inner">
            <Search size={20} className="search-icon-inside" />
            <input
              type="text"
              placeholder="Search products, collections..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
            <button onClick={() => setIsSearchOpen(false)}>
              <X size={20} />
            </button>
          </div>
        </div>
      )}

      {/* ================= WISHLIST DRAWER ================= */}
      <div className={`side-drawer ${isWishlistOpen ? "open" : ""}`}>
        <div className="drawer-header">
          <h3>Wishlist (0)</h3>
          <button onClick={() => setIsWishlistOpen(false)}>
            <X size={20} />
          </button>
        </div>
        <div className="drawer-body empty-drawer">
          <p>Your wishlist is currently empty.</p>
          <Link to="/shop" onClick={closeAll} className="drawer-btn">
            Explore Shop
          </Link>
        </div>
      </div>

      {/* ================= CART DRAWER ================= */}
      <div className={`side-drawer ${isCartOpen ? "open" : ""}`}>
        <div className="drawer-header">
          <h3>Shopping Cart</h3>
          <button onClick={() => setIsCartOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          <div className="cart-item">
            <img
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=200&q=80"
              alt="Asgaard Sofa"
            />
            <div className="cart-item-details">
              <h5>Asgaard Sofa</h5>
              <p>1 x <span className="highlight-price">Rp 250.000,00</span></p>
            </div>
            <button className="remove-btn">
              <Trash2 size={16} />
            </button>
          </div>

          <div className="cart-item">
            <img
              src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=200&q=80"
              alt="Casaliving Wood"
            />
            <div className="cart-item-details">
              <h5>Casaliving Wood</h5>
              <p>1 x <span className="highlight-price">Rp 270.000,00</span></p>
            </div>
            <button className="remove-btn">
              <Trash2 size={16} />
            </button>
          </div>
        </div>

        <div className="drawer-footer">
          <div className="subtotal-row">
            <span>Subtotal</span>
            <span className="total-price">Rp 520.000,00</span>
          </div>
          <div className="drawer-actions-btns">
            <Link to="/cart" onClick={closeAll} className="btn-outline">
              Cart
            </Link>
            <Link to="/checkout" onClick={closeAll} className="btn-solid">
              Checkout
            </Link>
          </div>
        </div>
      </div>

      {/* Backdrop */}
      {(isWishlistOpen || isCartOpen) && (
        <div className="drawer-backdrop" onClick={closeAll}></div>
      )}
    </>
  );
};

export default Navbar;