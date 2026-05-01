const CATEGORIES = [
  { label: "Temples & Dhams", types: ["Temple"] },
  { label: "Education", types: ["School"] },
  { label: "Healthcare", types: ["Hospital", "Clinic"] },
  { label: "Connectivity", types: ["Connectivity", "Transit"] },
];

export default function Location({ nearby }) {
  return (
    <section className="location-section" id="location-sec">

      {/* HEADER */}
      <div className="location-header">
        <p className="location-tag">Location Advantage</p>
        <h2 className="location-title">
          In the Heart of <br /> Sacred Mathura
        </h2>
      </div>

      {/* MAIN GRID */}
      <div className="location-wrapper">

        {/* LEFT SIDE */}
        <div className="location-left">
          {CATEGORIES.map(({ label, types }) => {
            const items = nearby.filter((n) => types.includes(n.type));

            return (
              <div key={label} className="location-block">
                <h3 className="location-block-title">{label}</h3>

                {items.map((item) => (
                  <div key={item.name} className="location-row">
                    <span className="loc-name">{item.name}</span>
                    <span className="loc-dist">{item.dist}</span>
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        {/* RIGHT SIDE MAP */}
        <div className="location-map">
          <iframe
            title="map"
            src="https://www.google.com/maps?q=Vrindavan+Road+Mathura&output=embed"
            loading="lazy"
          ></iframe>
        </div>

      </div>
    </section>
  );
}