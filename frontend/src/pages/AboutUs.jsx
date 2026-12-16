
import "./AboutUs.css";

function AboutUs() {
  return (
    <main className="about-page">

      <section className="about-hero">
        <p>WELCOME TO AWAN EYE VISION</p>
        <h1>About Us</h1>
        <span>See the world with confidence and style.</span>
      </section>

      <section className="about-content">
        <div className="about-text">
          <h2>Our Story</h2>
          <p>
            Welcome to Awan Eye Vision. We bring together style,
            comfort and everyday eyewear needs in one place.
            Our collection includes eyeglasses, sunglasses,
            contact lenses and eye care products.
          </p>

          <h2>Our Purpose</h2>
          <p>
            Our goal is to make choosing eyewear simple and
            convenient, with a range of options for different
            styles and everyday needs.
          </p>

          <h2>Why Choose Awan Eye Vision?</h2>
          <p>
            We aim to provide a convenient shopping experience,
            helpful customer support and eyewear options for
            men, women and kids.
          </p>
        </div>
      </section>

      {/* FOUNDERS SECTION */}
      <section className="founders-section">
        <div className="founders-heading">
          <p>THE PEOPLE BEHIND OUR BRAND</p>
          <h2>Meet Our Founders</h2>
          <span>
            The brothers behind Awan Eye Vision.
          </span>
        </div>

        <div className="founders-container">

          <div className="founder-card">
            <img
              src="/images/owners/ammar.jpeg"
              alt="Ammar Awan"
            />
            <h3>Ammar Awan</h3>
            <p>Co-Founder & Owner</p>
          </div>

          <div className="founder-card">
            <img
              src="/images/owners/abdullah.jpeg"
              alt="Abdullah Awan"
            />
            <h3>Abdullah Awan</h3>
            <p>Co-Founder & Owner</p>
          </div>

        </div>
      </section>

    </main>
  );
}

export default AboutUs;
