
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { sunglassesProducts } from "./SunglassesProducts";
import "./SunglassesDetails.css";

function SunglassesDetails() {
  const { id } = useParams();

  const allProducts = [
    ...sunglassesProducts.men,
    ...sunglassesProducts.women,
    ...sunglassesProducts.kids,
  ];

  const product = allProducts.find(
    (item) => item.id === Number(id)
  );

  const [selectedImage, setSelectedImage] = useState(0);
  const [rating, setRating] = useState(0);
  const [reviewName, setReviewName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [reviews, setReviews] = useState([]);

  if (!product) {
    return <h2>Product not found</h2>;
  }

  const productImages = product.images;

  const category =
    product.id <= 5
      ? "Men"
      : product.id <= 10
      ? "Women"
      : "Kids";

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
              <p>
                Shipping and return information will be
                updated soon.
              </p>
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
