import express from "express";
import { addSubCategory, getAllSubCategories, deleteSubCategory, getSubCategoriesByCategory } from "../controllers/subCategory.controller.js";

const router = express.Router();

router.post("/add", addSubCategory);
router.get("/", getAllSubCategories);
router.delete("/:id", deleteSubCategory);


router.get("/:categoryId", getSubCategoriesByCategory);

export default router;
