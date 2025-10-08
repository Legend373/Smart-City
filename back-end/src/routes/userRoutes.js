import express from "express"
import { register, login, getProfile, createAdmin, updateProfile, changePassword, verifyOtp } from "../controllers/userController.js"
import { requireAuth } from "../middleware/authMiddleware.js"

const router = express.Router()

router.post("/register", register)
router.post("/login", login)
router.post("/create-admin", createAdmin);
router.post("/verify-otp", verifyOtp);
router.get("/profile", requireAuth, getProfile)
router.patch("/profile", requireAuth, updateProfile)
router.patch("/change-password", requireAuth, changePassword)

export default router
