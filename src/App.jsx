import "./styles/global.css";
import DB from "./data/db";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import StatsBar from "./components/StatsBar";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Amenities from "./components/Amenities";
import Location from "./components/Location";
import Investment from "./components/Investment";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const scrollTo = (id) =>
    document.getElementById(`${id}-sec`)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div>
      {/* Announcement bar */}
      <div className="highlight-strip">
        ✦ New Launch · ₹85 Lakhs · East-Facing Vastu Flat · Ready to Move ✦
      </div>

      <Nav onNav={scrollTo} />
      <Hero property={DB.property} />
      <StatsBar property={DB.property} />
      <About property={DB.property} />
      <Gallery />
      <Amenities amenities={DB.amenities} />
      <Location nearby={DB.nearby} />
      <Investment investment={DB.investment} />
      <Contact />
      <Footer property={DB.property} />
    </div>
  );
}
