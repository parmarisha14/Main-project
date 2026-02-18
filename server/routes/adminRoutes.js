import express from "express";
import {registerAdmin,loginAdmin,checkSession,logoutAdmin} from "../controllers/adminController.js";

const router = express.Router();

router.post("/register", registerAdmin);
router.post("/login", loginAdmin);
router.get("/check", checkSession);
router.get("/logout", logoutAdmin);

export default router;
