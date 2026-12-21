
import { useState } from "react";
import { Link } from "react-router-dom";
import "./EyeCare.css";
import { useCart } from "../../context/CartContext";
import { useProducts } from "../../context/ProductContext";

function EyeCare() {
  const [rating, setRating] = useState(0);
  const [reviewName, setReviewName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [reviews, setReviews] = useState([]);

  const { addToCart } = useCart();
  const { products, loading, error } = useProducts();

  const product = products.find(
    (item) =>
      item.id === "eyecare-1" &&
      item.productType === "Eye Care"
  );

  if (loading) {
    return <h2>Loading product...</h2>;
  }

  if (error) {
    return <h2>Product load nahi ho saka. Please refresh karein.</h2>;
  }

  if (!product) {
    return <h2>Eye Care product not found</h2>;
  }

  return (
    <section className="eyecare-page">

      <div className="eyecare-container">

        {/* PRODUCT IMAGE */}

        <div className="eyecare-product-image">
          <img
            src={product.image}
            alt={product.name}
          />
        </div>

        {/* PRODUCT INFORMATION */}

        <div className="eyecare-product-info">

          <p className="eyecare-category">
            EYE CARE
          </p>

          <h1>{product.name}</h1>

          <p className="eyecare-price">
            Rs. {product.price.toLocaleString("en-PK")}
          </p>

          <p className="eyecare-short-description">
            {product.description ||
              "Everyday care for clean and comfortable lenses."}
          </p>

          <div className="eyecare-details">
            <h3>Product Details</h3>
            <p>Brand: {product.brand || "Solite"}</p>
            <p>Category: Eye Care</p>
            <p>Product Type: Eye Care Solution</p>
          </div>

          <button
            className="eyecare-cart-button"
            type="button"
            onClick={() => {
              addToCart({
                ...product,
                category: "EyeCare",
                displayCategory: "Eye Care",
                productType: "Eye Care",
                image: product.image,
                price: Number(product.price) || 0,
              });

              alert(`${product.name} added to cart!`);
            }}
          >
            ADD TO CART
          </button>

          {/* ACCORDIONS */}

          <div className="eyecare-accordions">

            <details>
              <summary>Description</summary>
              <p>
                {product.description ||
                  "Everyday care for clean and comfortable lenses. Please follow the instructions printed on the bottle."}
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

              <div className="eyecare-review-form">

                <h3>Write a Review</h3>
                <p>Your Rating</p>

                <div className="eyecare-stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      className={
                        star <= rating ? "selected-star" : ""
                      }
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
                  className="eyecare-submit-review"
                  onClick={() => {
                    if (
                      !rating ||
                      !reviewName.trim() ||
                      !reviewText.trim()
                    ) {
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

              <div className="eyecare-submitted-reviews">

                {reviews.map((review, index) => (
                  <div key={index} className="eyecare-single-review">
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

          <Link to="/" className="eyecare-back-button">
            ← Back to Home
          </Link>

        </div>
      </div>
    </section>
  );
}

export default EyeCare;
