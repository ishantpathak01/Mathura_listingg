const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Property title is required"],
      trim: true,
    },
    tagline: { type: String, trim: true },
    location: { type: String, required: true },
    price: { type: Number, required: true },
    priceUnit: { type: String, default: "Lakh" },
    area: { type: Number },
    bhk: { type: Number },
    baths: { type: Number },
    floor: { type: String },
    possession: { type: String },
    status: {
      type: String,
      enum: ["Available", "Sold", "Under Construction"],
      default: "Available",
    },
    rera: { type: String },
    builder: { type: String },
    description: { type: String },
    amenities: [{ icon: String, name: String, desc: String }],
    images: [{ type: String }],
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Property", propertySchema);
