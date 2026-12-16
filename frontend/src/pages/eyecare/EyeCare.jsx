
import { useState } from "react";
import { Link } from "react-router-dom";
import "./EyeCare.css";
import { useCart } from "../../context/CartContext";

function EyeCare() {
  const [rating, setRating] = useState(0);
  const [reviewName, setReviewName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [reviews, setReviews] = useState([]);
  const { addToCart } = useCart();

  return (
    <section className="eyecare-page">

      <div className="eyecare-container">

        {/* PRODUCT IMAGE */}

        <div className="eyecare-product-image">
          <img
            src="/images/eyecare/solite-bottle.png"
            alt="Solite Eye Care Solution"
          />
        </div>

        {/* PRODUCT INFORMATION */}

        <div className="eyecare-product-info">

          <p className="eyecare-category">
            EYE CARE
          </p>

          <h1>SOLITE – Eye Care Solution</h1>

          <p className="eyecare-price">
             Rs. 400
          </p>

          <p className="eyecare-short-description">
            Everyday care for clean and comfortable lenses.
          </p>

          <div className="eyecare-details">
            <h3>Product Details</h3>
            <p>Brand: Solite</p>
            <p>Category: Eye Care</p>
            <p>Product Type: Eye Care Solution</p>
          </div>

         <button
  className="eyecare-cart-button"
  type="button"
  onClick={() => {
    addToCart({
      id: 1,
      name: "SOLITE – Eye Care Solution",
      category: "EyeCare",
      productType: "Eye Care Solution",
      image: "/images/eyecare/solite-bottle.png",
      price: 400,
    });

    alert("SOLITE added to cart!");
  }}
>
  ADD TO CART
</button>
          {/* ACCORDIONS */}

          <div className="eyecare-accordions">

            <details>
              <summary>Description</summary>
              <p>
                Everyday care for clean and comfortable lenses.
                Please follow the instructions printed on the bottle.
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
