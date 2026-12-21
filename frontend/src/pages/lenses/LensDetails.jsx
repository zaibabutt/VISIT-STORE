
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./LensDetails.css";
import { useCart } from "../../context/CartContext";
import { useProducts } from "../../context/ProductContext";

function LensDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { products, loading, error } = useProducts();

  const product = products.find(
    (item) =>
      item.id === id &&
      item.productType === "Contact Lenses"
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
    return <h2>Products load nahi ho sake. Please refresh karein.</h2>;
  }

  if (!product) {
    return <h2>Lens not found</h2>;
  }

  const productImages =
    product.images?.length > 0
      ? product.images
      : [product.image];

  const addReview = () => {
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
  };

  return (
    <section className="lens-details-page">
      <div className="lens-details-container">

        {/* PRODUCT GALLERY */}
        <div className="lens-gallery">

          <div className="lens-thumbnails">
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

          <div className="lens-main-image">
            <img
              src={productImages[selectedImage]}
              alt={product.name}
            />
          </div>

        </div>

        {/* PRODUCT INFORMATION */}
        <div className="lens-information">

          <p className="lens-category">
            CONTACT LENSES
          </p>

          <h1>{product.name}</h1>

          <p className="lens-price">
            {product.price
              ? `Rs. ${product.price.toLocaleString("en-PK")}`
              : "Price will be updated"}
          </p>

          <p className="lens-description">
            Discover a beautiful new look with {product.color}
            contact lenses. Designed for a comfortable and
            stylish appearance.
          </p>

          <div className="lens-product-details">
            <h3>Product Details</h3>
            <p>Product Type: Contact Lenses</p>
            <p>Lens Color: {product.color}</p>
            <p>Included: {product.kit || "Free Lens Care Kit"}</p>
          </div>

          {/* FREE KIT */}
          <div className="free-lens-kit">
            <span>FREE GIFT</span>
            <h3>Free Lens Care Kit</h3>
            <p>
              A complimentary lens care kit is included
              with your lens purchase.
            </p>
          </div>

          <button
            className="lens-add-cart-button"
            type="button"
            onClick={() => {
              if (!product.price || Number(product.price) <= 0) {
                alert("Product price is not available yet.");
                return;
              }

              addToCart({
                ...product,
                category: "Contact Lenses",
                displayCategory: "Contact Lenses",
                productType: "Contact Lenses",
                image: product.image || productImages[0],
                price: Number(product.price),
              });

              alert(`${product.name} added to cart!`);
            }}
          >
            ADD TO CART
          </button>

          {/* ACCORDIONS */}
          <div className="lens-accordions">

            <details>
              <summary>Description</summary>
              <p>
                {product.name} offers a beautiful colored
                lens look. Please follow the manufacturer's
                instructions for safe use and care.
              </p>
            </details>

            <details>
              <summary>Lens Specifications</summary>
              <p>Color: {product.color}</p>
              <p>Type: Contact Lenses</p>
              <p>Care: Follow the product packaging instructions.</p>
            </details>

            <details>
              <summary>Free Lens Care Kit</summary>
              <p>
                A complimentary kit is included with this
                contact lens purchase.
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

            {/* CUSTOMER REVIEWS */}
            <details>
              <summary>Customer Reviews</summary>

              <div className="lens-review-form">
                <h3>Write a Review</h3>
                <p>Your Rating</p>

                <div className="lens-star-rating">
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

                <button type="button" onClick={addReview}>
                  Submit Review
                </button>
              </div>

              <div className="lens-submitted-reviews">
                {reviews.map((review, index) => (
                  <div key={index} className="lens-single-review">
                    <h4>{review.name}</h4>
                    <p className="lens-review-stars">
                      {"★".repeat(review.rating)}
                      {"☆".repeat(5 - review.rating)}
                    </p>
                    <p>{review.text}</p>
                  </div>
                ))}
              </div>

            </details>

          </div>

          <Link to="/lenses" className="lens-back-link">
            ← Back to Lenses
          </Link>

        </div>
      </div>
    </section>
  );
}

export default LensDetails;
