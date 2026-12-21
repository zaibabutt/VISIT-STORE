
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    // Original frontend product ID
    frontendId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    productType: {
      type: String,
      required: true,
      enum: [
        "Eyeglasses",
        "Sunglasses",
        "Contact Lenses",
        "Eye Care",
      ],
    },

    category: {
      type: [String],
      required: true,
      validate: {
        validator: (categories) => categories.length > 0,
        message: "At least one category is required.",
      },
    },

    brand: {
      type: String,
      default: "",
    },

    color: {
      type: String,
      default: "",
    },

    kit: {
      type: String,
      default: "",
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    image: {
      type: String,
      required: true,
    },

    images: {
      type: [String],
      default: [],
    },

    description: {
      type: String,
      default: "",
    },

    isNewArrival: {
      type: Boolean,
      default: false,
    },

    stock: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
