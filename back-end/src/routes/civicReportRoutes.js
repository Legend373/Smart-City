import express from "express";
import {
    getAllReports,
    getReportById,
    createReport,
    updateReport,
    updateReportStatus,
    deleteReport,
    getReportsByStatus,
    getUserReports,
    getReportStats,
    upload
} from "../controllers/civicReportController.js";

const router = express.Router();

/**
 * Route Base: /api/civic
 */

// Admin routes
router.get("/reports/user/:userId", getUserReports);
router.get("/reports/:id", getReportById);
router.put("/reports/:id", updateReport);
router.patch("/reports/:id", updateReportStatus);
router.delete("/reports/:id", deleteReport);
router.post("/reports", upload.array("images"), createReport);
router.get("/reports", getAllReports);
router.get("/reports/stats", getReportStats);
router.get("/reports/status/:status", getReportsByStatus);


export default router;
