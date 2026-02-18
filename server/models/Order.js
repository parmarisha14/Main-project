import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [{ name: String, price: Number, qty: Number, image: String }],
    totalAmount: Number,
    address: String,
    status: {
      type: String,
      default: "Pending",
      enum: ["Pending", "Confirmed"],
    },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
