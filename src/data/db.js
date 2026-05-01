const DB = {
  property: {
    id: "MBK-2024-001",
    title: "Shri Vrindavan Heights",
    tagline: "Luxury 3BHK Residence in the Heart of Sacred Mathura",
    location: "Vrindavan Road, Near Shri Krishna Janmabhoomi, Mathura, UP 281001",
    price: 85,
    priceUnit: "Lakh",
    area: 1500,
    bhk: 3,
    baths: 2,
    floor: "8th of 14",
    possession: "Ready to Move",
    status: "Available",
    rera: "UPRERAPRJ123456",
    builder: "Vrindavan Estates Pvt. Ltd.",
    description:
      "An extraordinary residence where devotion meets luxury. Nestled within the sacred precincts of Mathura — the birthplace of Lord Krishna — Shri Vrindavan Heights offers a rare confluence of spiritual heritage and contemporary living. Each apartment is designed to frame the city's ancient skyline while providing every modern comfort your family deserves.",
    specs: {
      "Super Built-up Area": "1500 sq. ft.",
      "Carpet Area": "~1080 sq. ft.",
      Configuration: "3 BHK + 2 Bath",
      Floor: "8th / 14 Floors",
      Facing: "East (Vastu-compliant)",
      Possession: "Ready to Move",
      Furnishing: "Semi-Furnished",
      "RERA No.": "UPRERAPRJ123456",
    },
  },

  amenities: [
    { icon: "🛗", name: "High-Speed Lift", desc: "2 automatic passenger elevators with 24×7 operation" },
    { icon: "🚗", name: "Covered Parking", desc: "Dedicated stilt + basement parking per unit" },
    { icon: "🔒", name: "24/7 Security", desc: "Trained guards, CCTV surveillance & intercom system" },
    { icon: "🌿", name: "Landscaped Gardens", desc: "Serene courtyard with native flora & meditation zones" },
    { icon: "🏊", name: "Swimming Pool", desc: "Temperature-controlled rooftop pool with city views" },
    { icon: "🏋️", name: "Fitness Centre", desc: "Fully equipped gym with modern machines" },
    { icon: "⚡", name: "Power Backup", desc: "100% power backup for common areas & lifts" },
    { icon: "💧", name: "Water Supply", desc: "24×7 borewell + municipal water supply, RO system" },
    { icon: "🛕", name: "Pooja Room", desc: "Dedicated in-unit temple space in every apartment" },
  ],

  nearby: [
    { name: "Shri Krishna Janmabhoomi", dist: "0.8 km", type: "Temple" },
    { name: "Dwarkadhish Temple", dist: "1.2 km", type: "Temple" },
    { name: "Delhi Public School Mathura", dist: "1.5 km", type: "School" },
    { name: "Bal Vikas International School", dist: "2.1 km", type: "School" },
    { name: "District Hospital Mathura", dist: "2.3 km", type: "Hospital" },
    { name: "Apollo Clinic Mathura", dist: "1.8 km", type: "Clinic" },
    { name: "Mathura Vrindavan Highway (NH-2)", dist: "1.0 km", type: "Connectivity" },
    { name: "Mathura Junction Railway Station", dist: "3.5 km", type: "Transit" },
  ],

  investment: [
    {
      num: "18%",
      title: "Projected ROI",
      desc: "Consistent annual appreciation driven by religious tourism growth and infrastructure expansion",
    },
    {
      num: "₹3.2L+",
      title: "Annual Rental Income",
      desc: "High demand from temple tourists, priests and NRI devotees ensures premium rental yields year-round",
    },
    {
      num: "2031",
      title: "Smart City Project",
      desc: "Mathura listed under UP Smart City Mission — major infrastructure upgrades will drive property values",
    },
  ],
};

export default DB;
