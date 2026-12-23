
import React, { useState } from "react";

import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import products from "./data/products";

import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activePanel, setActivePanel] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const addToCart = (product) => {
    setCart((previousCart) => {
      const existing = previousCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });
  };

  const changeQuantity = (id, amount) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const toggleWishlist = (product) => {
    setWishlist((previousWishlist) => {
      const exists = previousWishlist.some(
        (item) => item.id === product.id
      );

      return exists
        ? previousWishlist.filter((item) => item.id !== product.id)
        : [...previousWishlist, product];
    });
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  return (
    <div id="home">
      <Navbar
        cartCount={cartCount}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onCartClick={() =>
          setActivePanel(activePanel === "cart" ? "" : "cart")
        }
        onWishlistClick={() =>
          setActivePanel(activePanel === "wishlist" ? "" : "wishlist")
        }
      />

      <section className="hero">
        <h1>Welcome to MyStore</h1>
        <p>Discover amazing products at great prices.</p>
      </section>

      {activePanel && (
        <section className="shopping-panel">
          <button onClick={() => setActivePanel("")}>
            ✕ Close
          </button>

          <h2>
            {activePanel === "cart" ? "My Cart" : "My Wishlist"}
          </h2>

          {activePanel === "cart" ? (
            cart.length > 0 ? (
              cart.map((item) => (
                <div className="shopping-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div>
                    <h3>{item.name}</h3>
                    <p>₹{item.price.toLocaleString("en-IN")}</p>
                    <button onClick={() => changeQuantity(item.id, -1)}>
                      −
                    </button>
                    {" "}{item.quantity}{" "}
                    <button onClick={() => changeQuantity(item.id, 1)}>
                      +
                    </button>
                    <button onClick={() => changeQuantity(item.id, -item.quantity)}>
                      Remove
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p>Your cart is empty.</p>
            )
          ) : (
            wishlist.length > 0 ? (
              wishlist.map((item) => (
                <div className="shopping-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div>
                    <h3>{item.name}</h3>
                    <p>₹{item.price.toLocaleString("en-IN")}</p>
                    <button onClick={() => addToCart(item)}>
                      Add to Cart
                    </button>
                    <button onClick={() => toggleWishlist(item)}>
                      Remove ❤️
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <p>Your wishlist is empty.</p>
            )
          )}

          {activePanel === "cart" && cart.length > 0 && (
            <h3>
              Total: ₹{cart.reduce(
                (total, item) => total + item.price * item.quantity, 0
              ).toLocaleString("en-IN")}
            </h3>
          )}
        </section>
      )}

      <section id="products">
        <h2 className="section-title">Our Products</h2>

        <div className="product-container">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                name={product.name}
                price={product.price}
                category={product.category}
                image={product.image}
                rating={product.rating}
                reviews={product.reviews}
                isWishlisted={wishlist.some(
                  (item) => item.id === product.id
                )}
                onToggleWishlist={toggleWishlist}
                onAddToCart={addToCart}
                onViewDetails={setSelectedProduct}
              />
            ))
          ) : (
            <p>No products found!</p>
          )}
        </div>
      </section>

      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="product-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProduct(null)}>
              ✕
            </button>
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="modal-image"
            />
            <div className="modal-details">
              <h2>{selectedProduct.name}</h2>
              <p>{selectedProduct.category}</p>
              <h3>₹{selectedProduct.price.toLocaleString("en-IN")}</h3>
              <button onClick={() => addToCart(selectedProduct)}>
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}

      <footer>
        <p>© 2026 MyStore. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
