import "./contact.css";

function Contact() {
  return (
    <main className="contact-page">
      <section className="contact-banner">
        <h1>Contact Us</h1>
        <p>We are here to help you.</p>
      </section>

      <section className="contact-content">
        <h2>Awan Eye Vision</h2>
        <p>Near Ali Clinic, Main Bazar Dhoke Khabba Rawalpindi</p>
        <p>Phone: +92 319 0451497</p>
        <a href="https://wa.me/923190451497">
          Contact Us on WhatsApp
        </a>
<div className="contact-map">
  <h2>Find Our Store</h2>

  <iframe
    title="Awan Eye Vision Location"
    src="https://maps.google.com/maps?q=Ali%20Clinic%20Main%20Bazar%20Dhoke%20Khabba%20Rawalpindi&t=&z=16&ie=UTF8&iwloc=&output=embed"
    width="100%"
    height="350"
    style={{ border: 0 }}
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>

      </section>
    </main>
  );
}

export default Contact;