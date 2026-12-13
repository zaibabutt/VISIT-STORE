
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../components/NewArrivals";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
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

  const productImages = product.images || [product.image];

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
            Discover style and comfort with these {product.name} eyeglasses.
          </p>

          <div className="product-details-options">
            <h3>Product Details</h3>
            <p>Brand: {product.name}</p>
            <p>Category: {product.category}</p>
            <p>Product Type: Eyeglasses</p>
          </div>

          <button className="add-to-cart-button">
            ADD TO CART
          </button>

          <div className="product-accordions">

            <details>
              <summary>Description</summary>
              <p>
                Stylish {product.name} eyeglasses designed for
                everyday use.
              </p>
            </details>

            <details>
              <summary>Shipping & Returns</summary>
              <p>
                Shipping and return information will be updated soon.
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
