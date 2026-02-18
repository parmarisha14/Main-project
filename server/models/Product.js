import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    pro_id: {
      type: String,
      unique: true,
      default: () => Date.now().toString(),
    },

    name: { type: String, required: true },
    description: { type: String },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    subCategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SubCategory",
      required: true,
    },

    price: { type: Number, required: true },

    sellingPrice: {
      type: Number,
      required: true,
    },

    discount: { type: Number, default: 0 },

    brand: { type: String },
    modelNumber: { type: String },

    stock: { type: Number, required: true },

    bottleSize: {
      type: String,
    },

    images: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
