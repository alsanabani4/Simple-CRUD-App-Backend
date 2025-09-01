const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Pease enter the name"],
    },
    quantity: {
      type: Number,
      required: [true, "Please enter the quantity"],
      default: 0,
    },
    price: {
      type: Number,
      required: true,
      default: 0.0,
    },
    Image: {
      type: String,
      required: false,
    },
    description: {
      type: String,
    },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
