const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema({
  name: String,
  price: Number,
  image: String,
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  isAvailable: { type: Boolean, default: true }
});

module.exports = mongoose.model("MenuItem", menuItemSchema);
