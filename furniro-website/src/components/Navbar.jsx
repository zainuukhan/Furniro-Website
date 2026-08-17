import "./Navbar.css";

import {
  UserRound,
  Search,
  Heart,
  ShoppingCart,
} from "lucide-react";



const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <a href="/" className="logo">
          <div className="logo-mark">
            <span className="logo-line logo-line-1" />
            <span className="logo-line logo-line-2" />
            <span className="logo-line logo-line-3" />
          </div>

          <span className="logo-text">Furniro</span>
        </a>

        {/* Navigation */}
        <nav className="nav-links">
          <a href="/">Home</a>
          <a href="/shop">Shop</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>

        {/* Actions */}
        <div className="nav-actions">
          <button aria-label="Account">
            <UserRound size={20} strokeWidth={1.8} />
          </button>

          <button aria-label="Search">
            <Search size={21} strokeWidth={1.8} />
          </button>

          <button aria-label="Wishlist">
            <Heart size={21} strokeWidth={1.8} />
          </button>

          <button aria-label="Cart">
            <ShoppingCart size={21} strokeWidth={1.8} />
          </button>
        </div>

      </div>
    </header>
  );
};

export default Navbar;