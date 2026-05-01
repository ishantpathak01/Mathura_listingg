export default function Investment({ investment }) {
  return (
    <section className="section section-alt">
      <div className="section-header">
        <div className="eyebrow">Investment Potential</div>
        <h2 className="section-title serif">
          Why Mathura is the
          <br />
          Smart Investor's Choice
        </h2>
        <div className="divider" />
      </div>

      <div className="invest-grid">
        {investment.map((item) => (
          <div key={item.title} className="invest-card">
            <div className="invest-num">{item.num}</div>
            <div className="invest-title">{item.title}</div>
            <div className="invest-desc">{item.desc}</div>
          </div>
        ))}
      </div>

      <div className="invest-callout">
        <div className="invest-callout-icon">🕌</div>
        <div>
          <div className="invest-callout-title">The Mathura-Vrindavan Corridor</div>
          <div className="invest-callout-text">
            With over 50 lakh pilgrims visiting annually and the UP government's ₹22,000 crore
            Mathura-Vrindavan development plan, real estate in this sacred region is among the
            fastest appreciating in North India. This is not just a home — it's a generational
            asset.
          </div>
        </div>
      </div>
    </section>
  );
}
