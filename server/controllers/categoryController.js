import Category from "../models/Category.js";


export const addCategory = async (req, res) => {
  try {
    const { categoryName } = req.body;
    if (!categoryName) return res.status(400).json({ message: "Category name is required" });

    const exist = await Category.findOne({ categoryName });
    if (exist) return res.status(400).json({ message: "Category already exists" });

    const newCategory = await Category.create({ categoryName });
    res.status(201).json({ message: "Category added", category: newCategory });
  } catch (err) {
    res.status(500).json({ message: "Error adding category", error: err.message });
  }
};

export const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find({});
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: "Error fetching categories", error: err.message });
  }
};


export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    await Category.findByIdAndDelete(id);
    res.json({ message: "Category deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting category", error: err.message });
  }
};
