const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: String,
    category: String,
    price: Number,
    stock: Number,
    brand: String,
    thumbnail: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);