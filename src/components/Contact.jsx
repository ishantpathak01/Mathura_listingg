import { useState } from "react";

export default function Contact() {
  const [flipped, setFlipped] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    formData.append(
      "access_key",
      "1e7f3059-0404-4175-a151-94f72c512849"
    );

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    if (data.success) {
      setFlipped(true);
      form.reset();
    }
  };

  return (
    <section className="contact-section" id="contact-sec">
      <div className={`card-container ${flipped ? "flipped" : ""}`}>

        {/* FRONT */}
        <div className="card front">
          <h2 className="card-title serif">Book a Site Visit</h2>

          <form onSubmit={handleSubmit} className="contact-form">
            <input name="name" placeholder="Your Name" required />
            <input name="email" placeholder="Your Email" required />
            <textarea name="message" placeholder="Your Message" required />

            <button type="submit">Send Inquiry →</button>
          </form>
        </div>

        {/* BACK */}
        <div className="card back">
          <h2 className="thank-title">✨ Thank You!</h2>
          <p>Your request has been received.</p>
          <p>Our team will contact you soon.</p>
        </div>

      </div>
    </section>
  );
}