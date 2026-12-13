function ProductCard({ product, onAddToCart, onOpen }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img
          src={product.images[0]}
          alt={product.name}
          onClick={() => onOpen(product)}
        />
        <button
          className="add-cart-btn"
          onClick={() => onAddToCart(product)}
        >
          Add to Cart 🛒
        </button>
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>
        <p>{product.category} Eyeglasses</p>
        <h4>
          {product.price > 0
            ? `Rs. ${product.price}`
            : "Price will be added"}
        </h4>
        <button
          className="view-product-btn"
          onClick={() => onOpen(product)}
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default ProductCard;