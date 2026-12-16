
import { Link } from "react-router-dom";
import { lensesProducts } from "./LensesProducts";
import "./Lenses.css";

function Lenses() {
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
                
                <p>{product.color}</p>

                <span className="lens-product-price">
                  Rs. {product.price.toLocaleString("en-PK")}
                </span>
              </div>

            </Link>
          ))}

        </div>
      </section>

    </main>
  );
}

export default Lenses;
