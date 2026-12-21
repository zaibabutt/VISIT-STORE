
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./SunglassesDetails.css";
import { useCart } from "../../context/CartContext";
import { useProducts } from "../../context/ProductContext";

function SunglassesDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { products, loading, error } = useProducts();

  const product = products.find(
    (item) =>
      item.id === id &&
      item.productType === "Sunglasses"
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
    return <h2>Product not found</h2>;
  }

  const productImages =
    product.images?.length > 0
      ? product.images
      : [product.image];

  const category = product.category || "General";

  return (
    <section className="sunglasses-details-page">
      <div className="sunglasses-details-container">

        {/* PRODUCT GALLERY */}

        <div className="sunglasses-gallery">

          <div className="sunglasses-thumbnails">
            {productImages.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${product.name} view ${index + 1}`}
                className={
                  selectedImage === index ? "active" : ""
                }
                onClick={() => setSelectedImage(index)}
              />
            ))}
          </div>

          <div className="sunglasses-main-image">
            <img
              src={productImages[selectedImage]}
              alt={product.name}
            />
          </div>

        </div>

        {/* PRODUCT INFORMATION */}

        <div className="sunglasses-information">

          <p className="sunglasses-category">
            {category} Sunglasses
          </p>

          <h1>{product.name}</h1>

          <p className="sunglasses-price">
            Rs. {product.price.toLocaleString("en-PK")}
          </p>

          <p className="sunglasses-description-text">
            Discover style and comfort with these stylish{" "}
            {product.name} sunglasses from Awan Eye Vision.
          </p>

          <div className="sunglasses-details-options">
            <h3>Product Details</h3>
            <p>Brand: Awan Eye Vision</p>
            <p>Category: {category}</p>
            <p>Product Type: Sunglasses</p>
          </div>

          <button
            className="sunglasses-add-to-cart"
            type="button"
            onClick={() => {
              addToCart({
                ...product,
                category: `Sunglasses-${category}`,
                displayCategory: category,
                productType: "Sunglasses",
                image: product.image || productImages[0],
                price: Number(product.price) || 0,
              });

              alert(`${product.name} added to cart!`);
            }}
          >
            ADD TO CART
          </button>

          {/* ACCORDIONS */}

          <div className="sunglasses-accordions">

            <details>
              <summary>Description</summary>
              <p>
                Stylish {product.name} sunglasses designed
                for everyday use.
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

              <div className="sunglasses-submitted-reviews">
                {reviews.map((review, index) => (
                  <div
                    key={index}
                    className="sunglasses-single-review"
                  >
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

          <Link
            to="/sunglasses"
            className="sunglasses-back-link"
          >
            ← Back to Sunglasses
          </Link>

        </div>
      </div>
    </section>
  );
}

export default SunglassesDetails;
