export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* LEFT */}
        <div className="footer-col">
          <h2 className="footer-logo serif">VRINDAVAN ESTATES</h2>
          <p className="footer-desc">
            Luxury living in the sacred city of Mathura.
            Experience peace, comfort, and modern design.
          </p>
        </div>

        {/* CENTER */}
        <div className="footer-col">
          <h3 className="footer-heading">Quick Links</h3>
          <ul>
            <li>Overview</li>
            <li>Amenities</li>
            <li>Location</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="footer-col">
          <h3 className="footer-heading">Contact</h3>
          <p>📞 +91 98765 43210</p>
          <p>📧 sales@vrindavanestates.in</p>
          <p>📍 Mathura, Uttar Pradesh</p>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        © 2026 Vrindavan Estates • All Rights Reserved
      </div>

    </footer>
  );
}