
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <>
      {/* NEED HELP SECTION */}
      <section className="footer-help">
        <div className="footer-help-content">
          <p className="footer-small-heading">AWAN EYE VISION</p>
          <h2>Need Help Choosing?</h2>
          <p>Find your perfect eyewear with us.</p>

          <div className="footer-help-links">
            <Link to="/eyeglasses">Eyeglasses</Link>
            <Link to="/sunglasses">Sunglasses</Link>
            <Link to="/lenses">Contact Lenses</Link>
            <Link to="/eyecare">EyeCare</Link>
          </div>

          <div className="footer-help-buttons">
            <Link to="/eyeglasses" className="footer-shop-btn">
              SHOP EYEWEAR
            </Link>

            <a
              href="https://wa.me/923190451497"
              target="_blank"
              rel="noreferrer"
              className="footer-whatsapp-btn"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* MAIN FOOTER */}
      <footer className="main-footer">
        <div className="footer-columns">

          <div className="footer-column footer-about">
            <div className="footer-brand">
  <h3>AWAN EYE VISION</h3>
  <img src="/images/logo.png" alt="Awan Eye Vision" />
</div>
            <p>
              Your vision, our priority. Discover eyewear that
              combines comfort, quality and style.
            </p>

            <h4>Visit & Contact</h4>
            <p>
              Near Ali Clinic, Main Bazar Dhoke Khabba,
              Rawalpindi, Pakistan
            </p>
            <a href="tel:+923190451497">+92 319 0451497</a>
          
          </div>

          <div className="footer-column">
            <h3>COMPANY</h3>
            <Link to="/">Home</Link>
            <Link to="/contact">Contact Us</Link>
            <Link to="/about">About Us</Link>
            <Link to="/eyesight">Eyesight Checking</Link>
            <Link to="/eyecare">EyeCare</Link>
          </div>

          <div className="footer-column">
            <h3>SHOP</h3>
            <Link to="/eyeglasses">Eyeglasses</Link>
            <Link to="/sunglasses">Sunglasses</Link>
            <Link to="/lenses">Contact Lenses</Link>
            <Link to="/new-arrivals">New Arrivals</Link>
            <Link to="/track-order">Track My Order</Link>
          </div>

          <div className="footer-column">
            <h3>ORDER WITH CONFIDENCE</h3>
            <p>Cash on Delivery available</p>

            <h4>Payment Methods</h4>

            <div className="footer-payment-logos">
              <img src="/images/payments/EASYPAISA.png" alt="Easypaisa" />
              <img src="/images/payments/JAZZCASH.png" alt="JazzCash" />
              <img src="/images/payments/VISA.png" alt="Visa" />
            </div>
  
            <h4>Customer Support</h4>

<a
  href="https://wa.me/923190451497"
  target="_blank"
  rel="noreferrer"
>
  WhatsApp 1: +92 319 0451497
</a>

<a
  href="https://wa.me/923139612980"
  target="_blank"
  rel="noreferrer"
>
  WhatsApp 2: +92 313 9612980
</a>

          </div>

        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Awan Eye Vision. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default Footer;
