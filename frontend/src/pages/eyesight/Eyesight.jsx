
import { useState } from "react";
import "./Eyesight.css";

function Eyesight() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const bookAppointment = (e) => {
    e.preventDefault();

    const message = `Assalam o Alaikum, I want to book an eyesight checking appointment.

Name: ${name}
Phone: ${phone}`;

    window.open(
      `https://wa.me/923190451497?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <main className="eyesight-page">

      <section className="eyesight-banner">
        <div>
          <p>AWAN EYE VISION</p>
          <h1>Eyesight Checking</h1>
          <span>Take the first step towards clearer vision.</span>
        </div>
      </section>

      <section className="eyesight-content">
        <div className="eyesight-info">
          <p className="eyesight-small-title">CARE FOR YOUR EYES</p>
          <h2>Eyesight Checking Facility</h2>
          <p>
            Get information about eyesight checking at Awan Eye Vision.
            Contact us to confirm availability and appointment details.
          </p>
        </div>

        <div className="eyesight-booking">
          <h2>Book an Appointment</h2>
          <p>Send us your details on WhatsApp.</p>

          <form onSubmit={bookAppointment}>
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              type="tel"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />

            <button type="submit">
              BOOK THROUGH WHATSAPP
            </button>
          </form>
        </div>
      </section>

    </main>
  );
}

export default Eyesight;
