import express from "express";
import { register, login, logout, getProfile, updateProfile, updatePlan } from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", protect, logout);
router.route("/profile").get(protect, getProfile).put(protect, updateProfile);
router.put("/plan", protect, updatePlan);

export default router;
