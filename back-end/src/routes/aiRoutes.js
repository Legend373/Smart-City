import express from "express"
import { chat, analyzeCivic, getUtilityInsights } from "../controllers/aiControllers.js"
import { requireAuth } from "../middleware/authMiddleware.js"

const router = express.Router()

router.post("/chat", chat)
router.post("/analyze-civic", requireAuth, analyzeCivic)
router.post("/utility-insights", requireAuth, getUtilityInsights)

export default router
