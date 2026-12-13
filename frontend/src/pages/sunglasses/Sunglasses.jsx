
import { Link } from "react-router-dom";
import { sunglassesProducts } from "./SunglassesProducts";
import "./Sunglasses.css";

function Sunglasses({ category = "All" }) {

  // All sunglasses products
  const allProducts = [
    ...sunglassesProducts.men,
    ...sunglassesProducts.women,
    ...sunglassesProducts.kids,
  ];

  // Category wise products
  const products =
    category === "All"
      ? allProducts
      : sunglassesProducts[category.toLowerCase()] || [];

  return (
    <main className="sunglasses-page">

      {/* HEADING */}

      <div className="sunglasses-heading">
        <p>AWAN EYE VISION</p>

        <h1>
          {category === "All"
            ? "Sunglasses Collection"
            : `${category} Sunglasses`}
        </h1>

        <span>Explore Our Collection</span>
      </div>

      {/* PRODUCTS */}

      {products.length > 0 ? (

        <div className="sunglasses-grid">

          {products.map((product) => (

            <Link
              to={`/sunglasses/product/${product.id}`}
              className="sunglasses-card"
              key={product.id}
            >

              <div className="sunglasses-image">

                <img
                  src={product.images[0]}
                  alt={product.name}
                />

              </div>

              <h3>{product.name}</h3>

              <p>
                Rs. {product.price.toLocaleString("en-PK")}
              </p>

            </Link>

          ))}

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
