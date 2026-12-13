function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        <div className="footer-about">
          <img
            src="/images/logo.png"
            alt="Awan Eye Vision"
          />
          <h3>Awan Eye Vision</h3>
          <p>
            Discover quality eyewear with style and comfort.
            Find the perfect vision for every moment.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/eyeglasses">Eyeglasses</a>
          <a href="/sunglasses">Sunglasses</a>
          <a href="/contact-lenses">Contact Lenses</a>
        </div>

        <div className="footer-links">
          <h3>Customer Support</h3>
          <a href="/about">About Us</a>
          <a href="/contact">Contact Us</a>
          <a href="/shipping">Shipping Information</a>
          <a href="/returns">Returns & Exchange</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Information</h3>
          <p>Email: Your email will go here</p>
          <p>Phone: Your phone number will go here</p>
          <p>Pakistan</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Awan Eye Vision.
          All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;