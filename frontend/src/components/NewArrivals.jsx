
import { useRef } from "react";
import "./NewArrivals.css";
import { useWishlist } from "../context/WishlistContext";
import { useProducts } from "../context/ProductContext";

// Temporary compatibility: doosri files ko abhi is export ki zaroorat hai.
export const products = [];

function NewArrivals() {
  const sliderRef = useRef(null);

  const { products: allProducts, loading, error } = useProducts();

  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  // MongoDB se sirf eyeglasses ke 18 products
  const products = allProducts
    .filter((product) => product.productType === "Eyeglasses")
    .sort((a, b) => {
      const idA = Number(a.frontendId?.split("-").pop()) || 0;
      const idB = Number(b.frontendId?.split("-").pop()) || 0;
      return idA - idB;
    });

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

    const productCategory = `Eyeglasses-${product.category}`;

    if (isInWishlist(product.id, productCategory)) {
      removeFromWishlist(product.id, productCategory);
    } else {
      addToWishlist({
        ...product,
        category: productCategory,
        displayCategory: product.category,
        productType: "Eyeglasses",
        image: product.image,
        price: Number(product.price) || 0,
      });
    }
  };

  return (
    <section className="new-arrivals-section">
      <div className="new-arrivals-heading">
        <div>
          <p className="new-arrivals-small-title">JUST ARRIVED</p>
          <h2>New Arrivals</h2>
          <p className="new-arrivals-subtitle">
            Fresh frames. A new favourite for every day.
          </p>
        </div>

        <a href="/new-arrivals" className="view-all-link">
          View All
        </a>
      </div>

      {loading ? (
        <p>Loading products...</p>
      ) : error ? (
        <p>Products load nahi ho sake. Please refresh karein.</p>
      ) : (
        <div className="new-arrivals-slider-wrapper">
          <button
            className="arrival-arrow arrival-prev"
            onClick={() => moveSlider(-1)}
            aria-label="Previous products"
          >
            &#10094;
          </button>

          <div className="new-arrivals-slider" ref={sliderRef}>
            {products.map((product) => (
              <a
                href={`/product/${product.id}`}
                className="arrival-product-card"
                key={product.id}
              >
                <div className="arrival-image-box">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="arrival-product-image"
                  />

                  <span className="arrival-new-label">NEW</span>

                  <button
                    type="button"
                    className={`arrival-wishlist-btn ${
                      isInWishlist(
                        product.id,
                        `Eyeglasses-${product.category}`
                      )
                        ? "active"
                        : ""
                    }`}
                    onClick={(event) => toggleWishlist(event, product)}
                    aria-label="Add to Wishlist"
                  >
                    {isInWishlist(
                      product.id,
                      `Eyeglasses-${product.category}`
                    )
                      ? "♥"
                      : "♡"}
                  </button>
                </div>

                <div className="arrival-product-info">
                  <p className="arrival-category">{product.category}</p>
                  <h3>{product.name}</h3>

                  <p className="arrival-price">
                    Rs.{" "}
                    {product.price?.toLocaleString("en-PK") ||
                      "Price will be added"}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <button
            className="arrival-arrow arrival-next"
            onClick={() => moveSlider(1)}
            aria-label="Next products"
          >
            &#10095;
          </button>
        </div>
      )}
    </section>
  );
}

export default NewArrivals;
