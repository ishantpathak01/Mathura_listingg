export default function About({ property }) {
  return (
    <section className="section about-section" id="overview-sec">
      
      <div className="section-header center">
        <div className="eyebrow">About the Property</div>
        <h2 className="section-title serif">
          Sacred Location, Modern Living
        </h2>
        <div className="divider center" />
      </div>

      <div className="about-container">
        
        {/* LEFT TEXT */}
        <div className="about-left">
          <p className="about-text big">{property.description}</p>

          <p className="about-text">
            Vastu-compliant, east-facing home designed to capture the first light
            of dawn. A perfect blend of spirituality and modern comfort in the
            heart of Mathura.
          </p>
        </div>

        {/* RIGHT CARD */}
        <div className="about-right">
          <div className="specs-grid" id="specs-sec">
            {Object.entries(property.specs).map(([key, val]) => (
              <div key={key} className="spec-card">
                <div className="spec-value">{val}</div>
                <div className="spec-label">{key}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}