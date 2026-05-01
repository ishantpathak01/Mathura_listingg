// src/pages/BuyerHome.jsx
import Hero from "../components/Hero";
import About from "../components/About";
import Amenities from "../components/Amenities";

export default function BuyerHome() {
  return (
    <>
      <Hero />
      <About property={{ description: "Luxury property", specs: { Area: "1500 sq ft" } }} />
      <Amenities />
    </>
  );
}