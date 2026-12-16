
import { useState } from "react";
import { Link } from "react-router-dom";
import "./HeaderFooter.css";
import { useCart } from "../context/CartContext";

import { products as eyeglassesProducts } from "./NewArrivals";
import { sunglassesProducts } from "../pages/sunglasses/SunglassesProducts";
import { lensesProducts } from "../pages/lenses/LensesProducts";

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 5 5" />
    </svg>
  );
}

function AccountIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.5 21c.5-4.2 3.3-6.5 7.5-6.5s7 2.3 7.5 6.5" />
    </svg>
  );
}

function WishlistIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <path d="M20.8 8.8c0 4.3-8.8 10.2-8.8 10.2S3.2 13.1 3.2 8.8A4.5 4.5 0 0 1 12 6.4a4.5 4.5 0 0 1 8.8 2.4Z" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <path d="M4 8h16l-1.3 13H5.3L4 8Z" />
      <path d="M8 9V6a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [eyeOpen, setEyeOpen] = useState(false);
  const [sunOpen, setSunOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const { cartCount } = useCart();

  const closeMobileMenu = () => {
    setMenuOpen(false);
    setEyeOpen(false);
    setSunOpen(false);
  };

  const allSearchProducts = [
    ...eyeglassesProducts.map((product) => ({
      ...product,
      productType: "Eyeglasses",
      category: `${product.category} Eyeglasses`,
      searchLink: `/product/${product.id}`,
    })),

    ...Object.entries(sunglassesProducts).flatMap(([category, items]) =>
      items.map((product) => ({
        ...product,
        image: product.images?.[0],
        productType: "Sunglasses",
        category: `${category} Sunglasses`,
        searchLink: `/sunglasses/product/${product.id}`,
      }))
    ),

    ...lensesProducts.map((product) => ({
      ...product,
      productType: "Contact Lenses",
      category: "Contact Lenses",
      searchLink: `/lenses/product/${product.id}`,
    })),
  ];

  const filteredProducts = searchQuery.trim()
    ? allSearchProducts.filter((product) => {
        const searchText = [
          product.name,
          product.category,
          product.color,
          product.productType,
        ]
          .join(" ")
          .toLowerCase();

        return searchText.includes(searchQuery.trim().toLowerCase());
      })
    : [];

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <>
      <div className="top-bar">
        Welcome to Awan Eye Vision | Discover Your Perfect Look
      </div>

      <header className="main-header">

        {/* MOBILE HAMBURGER */}
        <button
          className="hamburger-btn"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close Menu" : "Open Menu"}
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* LOGO */}
        <Link to="/" className="header-logo" onClick={closeMobileMenu}>
          <img
            src="/images/logo.png"
            alt="Awan Eye Vision Logo"
            className="site-logo"
          />
          <span className="brand-name">
            AWAN <span className="eye-color">EYE</span> VISION
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="desktop-nav">
          <Link to="/">Home</Link>

          <div className="nav-dropdown">
            <Link to="/eyeglasses">Eyeglasses ▾</Link>
            <div className="dropdown-menu">
              <Link to="/men">Men</Link>
              <Link to="/women">Women</Link>
              <Link to="/kids">Kids</Link>
            </div>
          </div>

          <div className="nav-dropdown">
            <Link to="/sunglasses">Sunglasses ▾</Link>
            <div className="dropdown-menu">
              <Link to="/sunglasses/men">Men</Link>
              <Link to="/sunglasses/women">Women</Link>
              <Link to="/sunglasses/kids">Kids</Link>
            </div>
          </div>

          <div className="nav-dropdown eyecare-dropdown">
            <Link to="/eyecare">EyeCare ▾</Link>

            <div className="eyecare-preview">
              <Link to="/eyecare" className="eyecare-preview-link">
                <img
                  src="/images/eyecare/solite-bottle.png"
                  alt="Solite Eye Care Solution"
                />
                <span>SOLITE</span>
                <small>Eye Care Solution</small>
              </Link>
            </div>
          </div>

          <Link to="/lenses">Contact Lenses</Link>
          <Link to="/eyesight">Eyesight Checking</Link>
          <Link to="/contact">Contact Us</Link>
        </nav>

        {/* HEADER ICONS */}
        <div className="header-icons">
          <button
            type="button"
            className="header-icon-btn"
            aria-label="Search"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen(!searchOpen)}
          >
            <SearchIcon />
          </button>

          <Link to="/account" className="header-icon-btn" aria-label="Account">
            <AccountIcon />
          </Link>

          <Link to="/wishlist" className="header-icon-btn" aria-label="Wishlist">
            <WishlistIcon />
          </Link>

          <Link to="/cart" className="header-icon-btn cart-icon-link" aria-label="Cart">
            <CartIcon />
            {cartCount > 0 && (
              <span className="cart-count">{cartCount}</span>
            )}
          </Link>
        </div>

        {/* SEARCH PANEL */}
        {searchOpen && (
          <section className="header-search-panel">
            <div className="header-search-box">
              <SearchIcon />

              <input
                type="search"
                placeholder="Search eyeglasses, sunglasses, lenses..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                autoFocus
              />

              <button
                type="button"
                className="search-close-btn"
                onClick={closeSearch}
                aria-label="Close Search"
              >
                ×
              </button>
            </div>

            {searchQuery.trim() && (
              <div className="header-search-results">
                {filteredProducts.length > 0 ? (
                  filteredProducts.slice(0, 8).map((product) => (
                    <Link
                      to={product.searchLink}
                      className="header-search-result"
                      key={`${product.productType}-${product.id}`}
                      onClick={closeSearch}
                    >
                      <img src={product.image} alt={product.name} />
                      <div>
                        <h4>{product.name}</h4>
                        <p>{product.category}</p>
                        <span>
                          Rs. {Number(product.price).toLocaleString("en-PK")}
                        </span>
                      </div>
                    </Link>
                  ))
                ) : (
                  <p className="search-no-results">
                    No products found. Try another name.
                  </p>
                )}
              </div>
            )}
          </section>
        )}
      </header>

      {/* MOBILE CATEGORY CIRCLES */}
      <div className="mobile-category-circles">
        <Link to="/men" onClick={closeMobileMenu}>
          <img src="/images/men-category.jpeg" alt="Men" />
          <span>Men</span>
        </Link>

        <Link to="/women" onClick={closeMobileMenu}>
          <img src="/images/women-category.jpeg" alt="Women" />
          <span>Women</span>
        </Link>

        <Link to="/kids" onClick={closeMobileMenu}>
          <img src="/images/kids-category.jpeg" alt="Kids" />
          <span>Kids</span>
        </Link>

        <Link to="/sunglasses" onClick={closeMobileMenu}>
          <img src="/images/sunglasses-category.jpeg" alt="Sunglasses" />
          <span>Sunglasses</span>
        </Link>

        <Link to="/lenses" onClick={closeMobileMenu}>
          <img src="/images/lenses-category.jpeg" alt="Lenses" />
          <span>Lenses</span>
        </Link>
      </div>

      {/* MOBILE MENU */}
      <nav className={`mobile-nav ${menuOpen ? "menu-open" : ""}`}>
        <Link to="/" onClick={closeMobileMenu}>Home</Link>

        <Link to="/eyecare" onClick={closeMobileMenu}>EyeCare</Link>

        <button
          type="button"
          onClick={() => setEyeOpen(!eyeOpen)}
          aria-expanded={eyeOpen}
        >
          <span>Eyeglasses</span>
          <span>{eyeOpen ? "−" : "+"}</span>
        </button>

        {eyeOpen && (
          <div className="mobile-submenu">
            <Link to="/eyeglasses" onClick={closeMobileMenu}>All Eyeglasses</Link>
            <Link to="/men" onClick={closeMobileMenu}>Men</Link>
            <Link to="/women" onClick={closeMobileMenu}>Women</Link>
            <Link to="/kids" onClick={closeMobileMenu}>Kids</Link>
          </div>
        )}

        <button
          type="button"
          onClick={() => setSunOpen(!sunOpen)}
          aria-expanded={sunOpen}
        >
          <span>Sunglasses</span>
          <span>{sunOpen ? "−" : "+"}</span>
        </button>

        {sunOpen && (
          <div className="mobile-submenu">
            <Link to="/sunglasses" onClick={closeMobileMenu}>All Sunglasses</Link>
            <Link to="/sunglasses/men" onClick={closeMobileMenu}>Men</Link>
            <Link to="/sunglasses/women" onClick={closeMobileMenu}>Women</Link>
            <Link to="/sunglasses/kids" onClick={closeMobileMenu}>Kids</Link>
          </div>
        )}

        <Link to="/lenses" onClick={closeMobileMenu}>Contact Lenses</Link>
        <Link to="/eyesight" onClick={closeMobileMenu}>Eyesight Checking</Link>
        <Link to="/contact" onClick={closeMobileMenu}>Contact Us</Link>
      </nav>

      {/* WHATSAPP */}
      <a
        href="https://wa.me/923190451497"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
      >
        WhatsApp
      </a>
    </>
  );
}

export default Header;
