import express from "express";
import { getCart, addToCart, removeItem } from "../controllers/cartController.js";
const router = express.Router();


router.get("/", getCart);
router.post("/add", addToCart);
router.delete("/remove/:id", removeItem);


export default router;