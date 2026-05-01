export default function Gallery() {
  return (
    <section className="gallery-section" id="gallery-sec">

      {/* SECTION HEADING (TOP) */}
      <div className="gallery-header">
        <p className="gallery-eyebrow">Explore</p>
        <h2 className="gallery-title">Property Tour</h2>
      </div>

      {/* IMAGE GRID */}
      <div className="gallery-grid">

        <div className="gallery-main">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
            alt="main"
          />
          <div className="gallery-overlay">Front View</div>
        </div>

        <div className="gallery-item">
          <img
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d"
            alt="img1"
          />
          <div className="gallery-overlay">Living Room</div>
        </div>

        <div className="gallery-item">
          <img
            src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde"
            alt="img2"
          />
          <div className="gallery-overlay">Bedroom</div>
        </div>

        <div className="gallery-item">
          <img
            src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea"
            alt="img3"
          />
          <div className="gallery-overlay">Kitchen</div>
        </div>

      </div>
    </section>
  );
}