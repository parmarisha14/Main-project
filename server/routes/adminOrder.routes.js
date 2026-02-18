import express from "express";
import { getAllOrders, updateOrderStatus, deleteOrder } from "../controllers/orderController.js";
const router = express.Router();

router.get("/", getAllOrders);
router.put("/:id", updateOrderStatus);
router.delete("/:id", deleteOrder); 

export default router;
