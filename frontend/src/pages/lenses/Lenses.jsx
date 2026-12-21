
import { Link } from "react-router-dom";
import { useProducts } from "../../context/ProductContext";
import "./Lenses.css";

function Lenses() {
  const { products: allProducts, loading, error } = useProducts();

  const lensesProducts = allProducts.filter(
    (product) => product.productType === "Contact Lenses"
  );

  return (
    <main className="lenses-page">

      {/* LENSES BANNER */}
      <section className="lenses-banner">
        <div className="lenses-banner-content">
          <p>AWAN EYE VISION</p>
          <h1>Contact Lenses Collection</h1>
          <span>
            Discover beautiful colors and express your style.
          </span>
        </div>
      </section>

      {/* LENSES PRODUCTS */}
      <section className="lenses-products-section">

        <div className="lenses-heading">
          <p>EXPLORE OUR COLLECTION</p>
          <h2>Find Your Perfect Lens</h2>
          <span>Choose your favorite eye color</span>
        </div>

        {loading ? (
          <p>Loading products...</p>
        ) : error ? (
          <p>Products load nahi ho sake. Please refresh karein.</p>
        ) : lensesProducts.length === 0 ? (
          <p>No lenses available right now.</p>
        ) : (
          <div className="lenses-products-grid">

            {lensesProducts.map((product) => (
              <Link
                to={`/lenses/product/${product.id}`}
                className="lens-product-card"
                key={product.id}
              >
                <div className="lens-product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />
                </div>

                <div className="lens-product-info">

                  <p>{product.color || product.name}</p>

                  <span className="lens-product-price">
                    Rs. {product.price.toLocaleString("en-PK")}
                  </span>
                </div>

              </Link>
            ))}

          </div>
        )}
      </section>

    </main>
  );
}

export default Lenses;
