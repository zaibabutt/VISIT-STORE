
import { useRef } from "react";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { useProducts } from "../context/ProductContext";
import "./NewArrivals.css";

function SunglassesHome() {
  const sliderRef = useRef(null);

  const { products, loading, error } = useProducts();

  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useWishlist();

  const allSunglasses = products.filter(
    (product) => product.productType === "Sunglasses"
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

    const productCategory = `Sunglasses-${product.category}`;

    if (isInWishlist(product.id, productCategory)) {
      removeFromWishlist(product.id, productCategory);
    } else {
      addToWishlist({
        ...product,
        category: productCategory,
        displayCategory: product.category,
        productType: "Sunglasses",
        image: product.image || product.images?.[0],
        price: Number(product.price) || 0,
      });
    }
  };

  return (
    <section className="new-arrivals-section sunglasses-home-section">
      <div className="new-arrivals-heading">
        <div>
          <p className="new-arrivals-small-title">THE SUN EDIT</p>
          <h2>Sunglasses Collection</h2>
          <p className="new-arrivals-subtitle">
            Find your perfect shade. Style for every sunny day.
          </p>
        </div>

        <Link to="/sunglasses" className="view-all-link">
          View All
        </Link>
      </div>

      <div className="new-arrivals-slider-wrapper">
        <button
          className="arrival-arrow arrival-prev"
          onClick={() => moveSlider(-1)}
          aria-label="Previous sunglasses"
        >
          &#10094;
        </button>

        <div className="new-arrivals-slider" ref={sliderRef}>
          {loading ? (
            <p>Loading sunglasses...</p>
          ) : error ? (
            <p>Unable to load sunglasses.</p>
          ) : allSunglasses.length === 0 ? (
            <p>No sunglasses available.</p>
          ) : (
            allSunglasses.map((product) => {
              const productCategory = `Sunglasses-${product.category}`;
              const saved = isInWishlist(product.id, productCategory);

              return (
                <div
                  className="arrival-product-card"
                  key={product.id}
                >
                  <div className="arrival-image-box">
                    <Link to={`/sunglasses/product/${product.id}`}>
                      <img
                        src={product.image || product.images?.[0]}
                        alt={product.name}
                        className="arrival-product-image"
                        loading="lazy"
                      />
                    </Link>

                    <button
                      type="button"
                      className="arrival-wishlist-btn"
                      onClick={(event) => toggleWishlist(event, product)}
                      aria-label="Add to Wishlist"
                    >
                      {saved ? "♥" : "♡"}
                    </button>
                  </div>

                  <Link
                    to={`/sunglasses/product/${product.id}`}
                    className="arrival-product-info"
                  >
                    <p className="arrival-category">
                      {product.category}
                    </p>
                    <h3>{product.name}</h3>
                    <p className="arrival-price">
                      Rs. {product.price.toLocaleString("en-PK")}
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
          aria-label="Next sunglasses"
        >
          &#10095;
        </button>
      </div>
    </section>
  );
}

export default SunglassesHome;
