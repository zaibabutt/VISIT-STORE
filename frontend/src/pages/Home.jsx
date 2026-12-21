
import { Link } from "react-router-dom";
import "./Home.css";
import NewArrivals from "../components/NewArrivals";
import SunglassesHome from "../components/SunglassesHome.jsx";
import LensesHome from "../components/LensesHome";

function Home() {
  return (
    <main className="home-page">

      {/* EXISTING HERO BANNER */}
      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-subtitle">
            WELCOME TO AWAN EYE VISION
          </p>

          <h1>
            See the World
            <span> in Style</span>
          </h1>

          <p className="hero-description">
            Discover stylish eyewear designed for your
            personality, comfort and everyday lifestyle.
          </p>

          <Link to="/eyeglasses" className="hero-button">
            SHOP EYEGLASSES
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="/images/hero-frames.jpeg"
            alt="Awan Eye Vision Eyewear Collection"
          />
        </div>
      </section>

      {/* BROWSE BY STYLE */}
      <section className="browse-style-section">
        <div className="browse-style-heading">
          <p>BROWSE BY STYLE</p>
          <h2>Eyewear Frame Your Vibe</h2>
          <span>
            Style made simple, for all life's moments
          </span>
        </div>

        <div className="browse-style-links">
          <Link to="/women">Women's Glasses</Link>
          <Link to="/men">Men's Glasses</Link>
          <Link to="/kids">Kids' Glasses</Link>
          <Link to="/sunglasses">Sunglasses</Link>
          <Link to="/lenses">Contact Lenses</Link>
          <Link to="/eyeglasses">Shop All Glasses</Link>
        </div>
      </section>

      {/* DAILY WEAR */}
      <section className="daily-wear-section">
        <div className="daily-wear-heading">
          <h2>Daily Wear</h2>
          <p>
            Frames for work, everyday comfort and weekends.
          </p>
        </div>

        <div className="daily-wear-grid">

          <Link to="/eyeglasses" className="daily-wear-card">
            <img src="/images/business.jpeg" alt="Business Casual Eyewear" />
            <div className="daily-wear-card-content">
              <h3>Business Casual</h3>
              <p>Polished eyewear made for work and beyond.</p>
            </div>
          </Link>

          <Link to="/eyeglasses" className="daily-wear-card">
            <img src="/images/daily.jpeg" alt="Daily Essentials Eyewear" />
            <div className="daily-wear-card-content">
              <h3>Daily Essentials</h3>
              <p>Comfortable, effortless frames for every day.</p>
            </div>
          </Link>

          <Link to="/eyeglasses" className="daily-wear-card">
            <img src="/images/statement.jpeg" alt="Statement Eyewear" />
            <div className="daily-wear-card-content">
              <h3>Statement</h3>
              <p>Bold frames designed to express your style.</p>
            </div>
          </Link>

          <Link to="/eyeglasses" className="daily-wear-card">
            <img src="/images/weekend.jpeg" alt="Weekend Wear Eyewear" />
            <div className="daily-wear-card-content">
              <h3>Weekend Wear</h3>
              <p>Relaxed styles for your weekends.</p>
            </div>
          </Link>

        </div>
      </section>

      {/* NEW ARRIVALS */}
      <NewArrivals />

      {/* SUNGLASSES BANNER */}
      <section className="sun-edit-section">
        <Link
          to="/sunglasses"
          className="sun-edit-banner-link"
          aria-label="Shop Awan Eye Vision sunglasses"
        >
          <img
            src="/images/sunglasses-banner.png"
            alt="Awan Eye Vision Sunglasses Collection"
            className="sun-edit-banner"
          />
        </Link>
      </section>

      {/* SUNGLASSES PRODUCTS */}
      <SunglassesHome />

      {/* CONTACT LENSES */}
      <LensesHome />

    </main>
  );
}

export default Home;
