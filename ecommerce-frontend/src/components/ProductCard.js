
import React from "react";

function ProductCard(props) {
  const rating = props.rating || 4.5;
  const reviews = props.reviews || 120;

  return (
    <div className="product-card">

      <div className="product-image-container">
        <img
          src={props.image}
          alt={props.name}
          className="product-image"
        />

        <button
          className="wishlist-button"
          onClick={() => props.onToggleWishlist(props.product)}
        >
          {props.isWishlisted ? "❤️" : "🤍"}
        </button>
      </div>

      <div className="product-info">
        <p>{props.category}</p>
        <h3>{props.name}</h3>

        <div className="product-rating">
          ⭐ {rating} ({reviews} reviews)
        </div>

        <h4>₹{props.price.toLocaleString("en-IN")}</h4>

        <div className="product-buttons">
          <button onClick={() => props.onAddToCart(props.product)}>
            Add to Cart
          </button>

          <button onClick={() => props.onViewDetails(props.product)}>
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
