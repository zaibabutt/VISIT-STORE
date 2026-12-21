
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import { useCart } from "../context/CartContext";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();

  const { products, loading, error } = useProducts();
  const { addToCart } = useCart();

  const product = products.find(
    (item) => item.id === id && item.productType === "Eyeglasses"
  );

  const [selectedImage, setSelectedImage] = useState(0);
  const [rating, setRating] = useState(0);
  const [reviewName, setReviewName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [reviews, setReviews] = useState([]);

  if (loading) {
    return <h2>Loading product...</h2>;
  }

  if (error) {
    return <h2>Unable to load product. Please refresh.</h2>;
  }

  if (!product) {
    return <h2>Product not found</h2>;
  }

  const productImages =
    product.images?.length > 0 ? product.images : [product.image];

  const handleAddToCart = () => {
    addToCart({
      ...product,
      category: `Eyeglasses-${product.category || "General"}`,
      displayCategory: product.category,
      productType: "Eyeglasses",
      image: product.image || productImages[0],
      price: Number(product.price) || 0,
    });

    alert(`${product.name} added to cart!`);
  };

  return (
    <section className="product-details-page">
      <div className="product-details-container">

        <div className="product-gallery">
          <div className="product-thumbnails">
            {productImages.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${product.name} view ${index + 1}`}
                className={selectedImage === index ? "active" : ""}
                onClick={() => setSelectedImage(index)}
              />
            ))}
          </div>

          <div className="product-main-image">
            <img
              src={productImages[selectedImage]}
              alt={product.name}
            />
          </div>
        </div>

        <div className="product-information">

          <p className="product-category">
            {product.category} Eyeglasses
          </p>

          <h1>{product.name}</h1>

          <p className="product-price">
            Rs. {product.price?.toLocaleString("en-PK") || "Price will be added"}
          </p>

          <p className="product-description-text">
            {product.description ||
              `Discover style and comfort with these ${product.name} eyeglasses.`}
          </p>

          <div className="product-details-options">
            <h3>Product Details</h3>
            <p>Brand: {product.brand || product.name}</p>
            <p>Category: {product.category}</p>
            <p>Product Type: Eyeglasses</p>
          </div>

          <button
            className="add-to-cart-button"
            type="button"
            onClick={handleAddToCart}
          >
            ADD TO CART
          </button>

          <div className="product-accordions">

            <details>
              <summary>Description</summary>
              <p>
                {product.description ||
                  `Stylish ${product.name} eyeglasses designed for everyday use.`}
              </p>
            </details>

            <details>
              <summary>Shipping & Returns</summary>

              <div className="shipping-returns-content">

                <h4>Shipping Information</h4>
                <p>We deliver across Pakistan.</p>
                <p>Cash on Delivery: Available</p>

                <h4>Payment Methods</h4>

                <div className="shipping-payment-methods">

                  <div className="shipping-payment-item">
                    <img
                      src="/images/payments/EASYPAISA.png"
                      alt="Easypaisa"
                    />
                    <span className="payment-available">
                      Available
                    </span>
                  </div>

                  <div className="shipping-payment-item">
                    <img
                      src="/images/payments/JAZZCASH.png"
                      alt="JazzCash"
                    />
                    <span className="payment-coming-soon">
                      Coming Soon
                    </span>
                  </div>

                  <div className="shipping-payment-item">
                    <img
                      src="/images/payments/VISA.png"
                      alt="Visa"
                    />
                    <span className="payment-coming-soon">
                      Coming Soon
                    </span>
                  </div>

                </div>

                <h4>Returns & Exchanges</h4>

                <p>
                  If you receive a damaged or incorrect product,
                  please contact our customer support.
                </p>

                <p>
                  For return or exchange assistance, contact us
                  through WhatsApp.
                </p>

                <a
                  href="https://wa.me/923190451497"
                  target="_blank"
                  rel="noreferrer"
                >
                  Contact Support
                </a>

              </div>
            </details>

            <details>
              <summary>Customer Reviews</summary>

              <div className="sunglasses-review-form">
                <h3>Write a Review</h3>
                <p>Your Rating</p>

                <div className="sunglasses-star-rating">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      className={star <= rating ? "selected-star" : ""}
                    >
                      ★
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  placeholder="Your Name"
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                />

                <textarea
                  placeholder="Write your experience..."
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                />

                <button
                  type="button"
                  onClick={() => {
                    if (!rating || !reviewName.trim() || !reviewText.trim()) {
                      alert("Please add your name, rating and review.");
                      return;
                    }

                    setReviews([
                      ...reviews,
                      {
                        name: reviewName,
                        rating,
                        text: reviewText,
                      },
                    ]);

                    setRating(0);
                    setReviewName("");
                    setReviewText("");
                  }}
                >
                  Submit Review
                </button>
              </div>

              <div className="sunglasses-submitted-reviews">
                {reviews.map((review, index) => (
                  <div key={index} className="sunglasses-single-review">
                    <h4>{review.name}</h4>

                    <p>
                      {"★".repeat(review.rating)}
                      {"☆".repeat(5 - review.rating)}
                    </p>

                    <p>{review.text}</p>
                  </div>
                ))}
              </div>
            </details>

          </div>

          <Link to="/new-arrivals" className="back-to-products">
            ← Back to New Arrivals
          </Link>

        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
