
import React from "react";
import { Link } from "react-router-dom";
import { products } from "../components/NewArrivals";
import "./CategoryPage.css";

function CategoryPage({ category }) {

  const categoryProducts = products.filter((product) =>
    category === "All"
      ? true
      : product.category.toLowerCase() === category.toLowerCase()
  );

  const banners = {
    Men: "/images/men-banner.png",
    Women: "/images/products/women-banner.png",
    Kids: "/images/products/kids-banner.png",
  };

  return (
    <main className="category-page">

      {/* Category Banner */}
      {banners[category] && (
        <div className="category-banner">
          <img
            src={banners[category]}
            alt={`Awan Eye Vision ${category} Eyeglasses`}
          />
        </div>
      )}

      {/* Category Heading */}
      <div className="category-heading">
        <p>AWAN EYE VISION</p>

        <h1>
          {category === "All"
            ? "Eyeglasses Collection"
            : `${category} Eyeglasses`}
        </h1>

        <span>Explore Our Collection</span>
      </div>

      {/* Products */}
      {categoryProducts.length > 0 ? (
        <div className="category-products-grid">

          {categoryProducts.map((product) => (
            <Link
              to={`/product/${product.id}`}
              className="category-product-card"
              key={product.id}
            >
              <div className="category-product-image">
                <img
                  src={product.image}
                  alt={product.name}
                />
              </div>

              <h3>{product.name}</h3>

              <p>
                Rs.{" "}
                {product.price?.toLocaleString("en-PK") ||
                  "Price will be added"}
              </p>
            </Link>
          ))}

        </div>
      ) : (
        <div className="category-empty">
          <h2>Coming Soon!</h2>
          <p>
            New {category} collection is coming soon.
          </p>
        </div>
      )}

    </main>
  );
}

export default CategoryPage;
