import { useState } from "react";


function ProductDetails({ product, onClose, onAddToCart }) {
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) return null;

  return (
    <div className="product-details">
      <button onClick={onClose} className="back-btn">
        ← Back to Products
      </button>

      <div className="details-layout">
        <div className="details-gallery">
          <img
            className="main-product-image"
            src={product.images[selectedImage]}
            alt={product.name}
          />

          <div className="thumbnail-images">
            {product.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${product.name} view ${index + 1}`}
                onClick={() => setSelectedImage(index)}
                className={
                  selectedImage === index ? "active-thumbnail" : ""
                }
              />
            ))}
          </div>
        </div>

        <div className="details-info">
          <p>{product.category} Eyeglasses</p>
          <h1>{product.name}</h1>

          <h2>
            {product.price > 0
              ? `Rs. ${product.price}`
              : "Price will be added"}
          </h2>

          <p>{product.description}</p>

          <button
            className="add-cart-btn"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart 🛒
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
