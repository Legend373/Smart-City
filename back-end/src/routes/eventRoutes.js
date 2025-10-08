import express from "express"
import {
    searchCityEvents,
    getEventDetails,
    saveEvent,
    getUserEvents,
    removeUserFromEvent,
} from "../controllers/eventsController.js"
import { requireAuth } from "../middleware/authMiddleware.js"

const router = express.Router()

router.get("/search", searchCityEvents)
router.get("/:eventId", getEventDetails)
router.post("/save", requireAuth, saveEvent)
router.get("/user/events", requireAuth, getUserEvents)
router.delete("/:eventId/remove", requireAuth, removeUserFromEvent)

export default router
