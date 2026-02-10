const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  tableNumber: Number,
  items: [
    {
      itemId: mongoose.Schema.Types.ObjectId,
      name: String,
      quantity: Number,
      price: Number
    }
  ],
  totalAmount: Number,
  status: {
    type: String,
    enum: ["pending", "preparing", "ready", "served"],
    default: "pending"
  }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
