
import React from "react";

function Navbar({
  cartCount,
  searchTerm,
  setSearchTerm,
  onCartClick,
  onWishlistClick
}) {
  return (
    <nav className="navbar">
      <h2 className="logo">MyStore</h2>

      <div className="nav-search">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#products">Products</a>

        <button onClick={onWishlistClick}>
          ❤️ Wishlist
        </button>

        <button onClick={onCartClick}>
          🛒 Cart ({cartCount})
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
