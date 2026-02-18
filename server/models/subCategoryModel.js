import mongoose from "mongoose";

const subCategorySchema = new mongoose.Schema({
  subCategoryName: {
    type: String,
    required: true
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",  
    required: true
  },
  status: {
    type: String,
    default: "Active"
  }
});

const SubCategory = mongoose.model("SubCategory", subCategorySchema);
export default SubCategory;
