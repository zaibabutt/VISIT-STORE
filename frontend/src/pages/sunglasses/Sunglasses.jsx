
import { Link } from "react-router-dom";
import { sunglassesProducts } from "./SunglassesProducts";
import { useWishlist } from "../../context/WishlistContext";
import "./Sunglasses.css";

function Sunglasses({ category = "All" }) {
  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useWishlist();

  const allProducts = [
    ...sunglassesProducts.men,
    ...sunglassesProducts.women,
    ...sunglassesProducts.kids,
  ];

  const products =
    category === "All"
      ? allProducts
      : sunglassesProducts[category.toLowerCase()] || [];

  const getProductCategory = (product) => {
    if (sunglassesProducts.men.some((item) => item.id === product.id)) {
      return "Sunglasses-Men";
    }

    if (sunglassesProducts.women.some((item) => item.id === product.id)) {
      return "Sunglasses-Women";
    }

    return "Sunglasses-Kids";
  };

  const toggleWishlist = (event, product) => {
    event.preventDefault();
    event.stopPropagation();

    const productCategory = getProductCategory(product);

    if (isInWishlist(product.id, productCategory)) {
      removeFromWishlist(product.id, productCategory);
    } else {
      addToWishlist({
        ...product,
        category: productCategory,
        productType: "Sunglasses",
        image: product.images[0],
        price: Number(product.price) || 0,
      });
    }
  };

  return (
    <main className="sunglasses-page">
      <div className="sunglasses-heading">
        <p>AWAN EYE VISION</p>
        <h1>
          {category === "All"
            ? "Sunglasses Collection"
            : `${category} Sunglasses`}
        </h1>
        <span>Explore Our Collection</span>
      </div>

      {products.length > 0 ? (
        <div className="sunglasses-grid">
          {products.map((product) => {
            const productCategory = getProductCategory(product);
            const saved = isInWishlist(product.id, productCategory);

            return (
              <div
                className="sunglasses-card"
                key={product.id}
              >
                <div className="sunglasses-image">
                  <Link to={`/sunglasses/product/${product.id}`}>
                    <img
                      src={product.images[0]}
                      alt={product.name}
                    />
                  </Link>

                  <button
                    type="button"
                    className={`sunglasses-wishlist-btn ${saved ? "active" : ""}`}
                    onClick={(event) => toggleWishlist(event, product)}
                    aria-label="Add to Wishlist"
                  >
                    {saved ? "♥" : "♡"}
                  </button>
                </div>

                <Link
                  to={`/sunglasses/product/${product.id}`}
                  className="sunglasses-card-info"
                >
                  <h3>{product.name}</h3>
                  <p>
                    Rs. {product.price.toLocaleString("en-PK")}
                  </p>
                </Link>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="sunglasses-empty">
          <h2>Coming Soon!</h2>
          <p>New sunglasses collection is coming soon.</p>
        </div>
      )}
    </main>
  );
}

export default Sunglasses;
