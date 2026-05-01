import { useEffect, useState } from "react";

export default function Hero({ property }) {
  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  // Only images (no changing text)
  const images = [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d",
    "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde",
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      {/* Background Images */}
      {images.map((img, i) => (
        <div
          key={i}
          className={`hero-bg-img ${i === index ? "active" : ""}`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}

      {/* Overlay */}
      <div className="hero-overlay" />

      {/* Static Content */}
      <div className="hero-center">
        <div className="hero-badge">Premium Property · Mathura</div>

        <h1 className="hero-title serif">
          {property.title}
        </h1>

        <p className="hero-sub">{property.location}</p>

        <div className="hero-price">
          ₹{property.price} {property.priceUnit}
        </div>

        <div className="cta-row">
          <button
            className="btn-primary"
            onClick={() => scrollTo("contact-sec")}
          >
            Book Site Visit
          </button>

          <button
            className="btn-secondary"
            onClick={() => scrollTo("overview-sec")}
          >
            Explore Details
          </button>
        </div>
      </div>
    </section>
  );
}