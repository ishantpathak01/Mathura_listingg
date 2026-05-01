export default function Amenities({ amenities }) {
  return (
    <section className="amenities" id="amenities-sec">

      <div className="amenities-header">
        <p className="amenities-tag">Amenities</p>
        <h2 className="amenities-title">Comfort Meets Luxury</h2>
      </div>

      <div className="amenities-grid">
        {amenities.map((a, i) => (
          <div key={i} className="amenity-card">
            <div className="amenity-icon">{a.icon}</div>
            <h3 className="amenity-name">{a.name}</h3>
            <p className="amenity-desc">{a.desc}</p>
          </div>
        ))}
      </div>

    </section>
  );
}