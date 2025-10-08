import express from "express";
import {
    getAllUtilities,
    getUtility,
    createUtility,
    updateUtility,
    deleteUtility,
    addUtilityAlert,
    removeUtilityAlert,
} from "../controllers/utilityController.js";

const router = express.Router();

router.get("/utilities", getAllUtilities);
router.get("/utilities/:id", getUtility);
router.post("/utilities", createUtility);
router.put("/utilities/:id", updateUtility);
router.delete("/utilities/:id", deleteUtility);
router.post("/utilities/:id/alerts", addUtilityAlert);
router.delete("/utilities/:id/alerts/:alertId", removeUtilityAlert);

export default router;
