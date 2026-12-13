
import { Link } from "react-router-dom";
import { products } from "../components/NewArrivals";
import "./NewArrivalsPage.css";

function NewArrivalsPage() {
  return (
    <section className="all-arrivals-page">
      <div className="all-arrivals-heading">
        <p>JUST ARRIVED</p>
        <h1>New Arrivals</h1>
        <span>Fresh frames. A new favourite for every day.</span>
      </div>

      <div className="all-arrivals-grid">
        {products.map((product) => (
          <Link
            to={`/product/${product.id}`}
            className="all-arrival-card"
            key={product.id}
          >
            <div className="all-arrival-image">
              <img src={product.image} alt={product.name} />
              <span>NEW</span>
            </div>

            <div className="all-arrival-info">
              <p>{product.category}</p>
              <h3>{product.name}</h3>
              <span>
  Rs. {product.price?.toLocaleString("en-PK") || "Price will be added"}
</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default NewArrivalsPage;
