import SubCategory from "../models/SubCategory.js";


export const addSubCategory = async (req, res) => {
  try {
    const { subCategoryName, categoryId } = req.body;
    if (!subCategoryName || !categoryId)
      return res.status(400).json({ message: "All fields are required" });

    const subCategory = await SubCategory.create({ subCategoryName, categoryId });
    res.status(201).json(subCategory);
  } catch (err) {
    res.status(500).json({ message: "Failed to add subcategory", error: err.message });
  }
};


export const getAllSubCategories = async (req, res) => {
  try {
    const subCategories = await SubCategory.find().populate("categoryId", "categoryName");
    res.json(subCategories);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch subcategories", error: err.message });
  }
};


export const deleteSubCategory = async (req, res) => {
  try {
    const { id } = req.params;
    await SubCategory.findByIdAndDelete(id);
    res.json({ message: "SubCategory deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete subcategory", error: err.message });
  }
};


export const getSubCategoriesByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    const subCategories = await SubCategory.find({ categoryId }); // ✅ fixed
    res.json(subCategories);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
