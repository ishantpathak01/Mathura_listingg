import { useState } from "react";

export default function Nav({ onNav }) {
  const [active, setActive] = useState("overview");

  const links = ["Overview", "Amenities", "Location", "Contact"];

  return (
    <nav className="nav">
      <div className="nav-logo serif">VRINDAVAN ESTATES</div>

      <div className="nav-links">
        {links.map((link) => {
          const id = link.toLowerCase();
          return (
            <button
              key={link}
              className={`nav-link ${active === id ? "active" : ""}`}
              onClick={() => {
                setActive(id);
                onNav(id);
              }}
            >
              {link}
              <span className="underline"></span>
            </button>
          );
        })}
      </div>

      {/* CTA Button */}
      <button className="nav-cta">Book Visit</button>
    </nav>
  );
}