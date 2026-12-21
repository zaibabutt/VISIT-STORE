
import { Link } from "react-router-dom";
import { useProducts } from "../context/ProductContext";
import { useWishlist } from "../context/WishlistContext";
import "./CategoryPage.css";

function CategoryPage({ category }) {
  const { products: allProducts, loading, error } = useProducts();

  const { addToWishlist, removeFromWishlist, isInWishlist } =
    useWishlist();

  const categoryProducts = allProducts.filter(
    (product) =>
      product.productType === "Eyeglasses" &&
      (category === "All" ||
        product.category?.toLowerCase() === category.toLowerCase())
  );

  const banners = {
    Men: "/images/men-banner.png",
    Women: "/images/products/women-banner.png",
    Kids: "/images/products/kids-banner.png",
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
    <main className="category-page">
      {banners[category] && (
        <div className="category-banner">
          <img
            src={banners[category]}
            alt={`Awan Eye Vision ${category} Eyeglasses`}
          />
        </div>
      )}

      <div className="category-heading">
        <p>AWAN EYE VISION</p>
        <h1>
          {category === "All"
            ? "Eyeglasses Collection"
            : `${category} Eyeglasses`}
        </h1>
        <span>Explore Our Collection</span>
      </div>

      {loading ? (
        <p>Loading products...</p>
      ) : error ? (
        <p>Products load nahi ho sake. Please refresh karein.</p>
      ) : categoryProducts.length > 0 ? (
        <div className="category-products-grid">
          {categoryProducts.map((product) => {
            const productCategory = `Eyeglasses-${product.category}`;
            const saved = isInWishlist(product.id, productCategory);

            return (
              <Link
                to={`/product/${product.id}`}
                className="category-product-card"
                key={product.id}
              >
                <div className="category-product-image">
                  <img src={product.image} alt={product.name} />

                  <button
                    type="button"
                    className={`category-wishlist-btn ${
                      saved ? "active" : ""
                    }`}
                    onClick={(event) => toggleWishlist(event, product)}
                    aria-label={
                      saved ? "Remove from wishlist" : "Add to wishlist"
                    }
                    title={
                      saved ? "Remove from Wishlist" : "Add to Wishlist"
                    }
                  >
                    {saved ? "♥" : "♡"}
                  </button>
                </div>

                <h3>{product.name}</h3>
                <p>
                  Rs.{" "}
                  {product.price?.toLocaleString("en-PK") ||
                    "Price will be added"}
                </p>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="category-empty">
          <h2>Coming Soon!</h2>
          <p>New {category} collection is coming soon.</p>
        </div>
      )}
    </main>
  );
}

export default CategoryPage;
