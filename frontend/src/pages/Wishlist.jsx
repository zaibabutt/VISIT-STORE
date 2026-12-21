
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import "./Wishlist.css";

function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();

  const getProductLink = (product) => {
    if (product.productType === "Sunglasses") {
      return `/sunglasses/product/${product.id}`;
    }

    if (product.productType === "Contact Lenses") {
      return `/lenses/product/${product.id}`;
    }

    if (product.productType === "Eye Care") {
      return "/eyecare";
    }

    return `/product/${product.id}`;
  };

  return (
    <div className="wishlist-page">
      <div className="wishlist-heading">
        <h1>My Wishlist</h1>
        <p>Your favourite products, all in one place.</p>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="wishlist-empty">
          <div className="wishlist-empty-heart">♡</div>
          <h2>Your Wishlist is Empty</h2>
          <p>You haven't saved any products yet.</p>
          <Link to="/eyeglasses" className="wishlist-shop-btn">
            Explore Eyeglasses
          </Link>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlistItems.map((product) => (
            <div
              className="wishlist-card"
              key={`${product.category}-${product.id}`}
            >
              <Link to={getProductLink(product)}>
                <img
                  src={product.image || product.images?.[0]}
                  alt={product.name}
                />
                <h3>{product.name}</h3>
              </Link>

              <p className="wishlist-price">
                Rs. {Number(product.price || 0).toLocaleString("en-PK")}
              </p>

              <button
                className="wishlist-remove-btn"
                onClick={() =>
                  removeFromWishlist(product.id, product.category)
                }
              >
                Remove ♡
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Wishlist;
