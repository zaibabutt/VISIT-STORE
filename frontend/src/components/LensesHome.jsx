
import { useRef } from "react";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { useProducts } from "../context/ProductContext";
import "./LensesHome.css";

function LensesHome() {
  const sliderRef = useRef(null);

  const { products, loading, error } = useProducts();

  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useWishlist();

  const lensesProducts = products.filter(
    (product) => product.productType === "Contact Lenses"
  );

  const moveSlider = (direction) => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({
        left: direction * 300,
        behavior: "smooth",
      });
    }
  };

  const toggleWishlist = (event, product) => {
    event.preventDefault();
    event.stopPropagation();

    const productCategory = "Contact Lenses";

    if (isInWishlist(product.id, productCategory)) {
      removeFromWishlist(product.id, productCategory);
    } else {
      addToWishlist({
        ...product,
        category: productCategory,
        displayCategory: "Contact Lenses",
        productType: "Contact Lenses",
        image: product.image || product.images?.[0],
        price: Number(product.price) || 0,
      });
    }
  };

  return (
    <section className="new-arrivals-section home-lenses-section">
      <div className="new-arrivals-heading">
        <div>
          <p className="new-arrivals-small-title">
            DISCOVER YOUR LOOK
          </p>
          <h2>Contact Lenses</h2>
          <p className="new-arrivals-subtitle">
            Explore beautiful colors for a fresh new look.
          </p>
        </div>

        <Link to="/lenses" className="view-all-link">
          View All
        </Link>
      </div>

      <div className="new-arrivals-slider-wrapper">
        <button
          className="arrival-arrow arrival-prev"
          onClick={() => moveSlider(-1)}
          aria-label="Previous lenses"
        >
          &#10094;
        </button>

        <div className="new-arrivals-slider" ref={sliderRef}>
          {loading ? (
            <p>Loading contact lenses...</p>
          ) : error ? (
            <p>Unable to load contact lenses.</p>
          ) : lensesProducts.length === 0 ? (
            <p>No contact lenses available.</p>
          ) : (
            lensesProducts.map((product) => {
              const saved = isInWishlist(
                product.id,
                "Contact Lenses"
              );

              return (
                <div
                  className="arrival-product-card"
                  key={product.id}
                >
                  <div className="arrival-image-box">
                    <Link to={`/lenses/product/${product.id}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="arrival-product-image"
                        loading="lazy"
                      />
                    </Link>

                    <button
                      type="button"
                      className={`arrival-wishlist-btn ${saved ? "active" : ""}`}
                      onClick={(event) => toggleWishlist(event, product)}
                      aria-label="Add to Wishlist"
                    >
                      {saved ? "♥" : "♡"}
                    </button>
                  </div>

                  <Link
                    to={`/lenses/product/${product.id}`}
                    className="arrival-product-info"
                  >
                    <h3>{product.name}</h3>
                    <p className="arrival-category">
                      {product.color}
                    </p>
                  </Link>
                </div>
              );
            })
          )}
        </div>

        <button
          className="arrival-arrow arrival-next"
          onClick={() => moveSlider(1)}
          aria-label="Next lenses"
        >
          &#10095;
        </button>
      </div>
    </section>
  );
}

export default LensesHome;
