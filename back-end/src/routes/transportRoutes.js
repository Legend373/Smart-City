import express from "express";
import {
    getAllRoutes,
    createRoute,
    updateRoute,
    deleteRoute,
    updateRouteStatus,
    addSchedule,
    updateSchedule,
    deleteSchedule,
    addAlert,
    clearAlerts,
    getUserRoutes,
    getRouteSchedules,
} from "../controllers/transportController.js";

const router = express.Router();

// Admin routes
router.get("/admin/transport/routes", getAllRoutes);
router.post("/admin/transport/routes", createRoute);
router.put("/admin/transport/routes/:id", updateRoute);
router.delete("/admin/transport/routes/:id", deleteRoute);
router.patch("/admin/transport/routes/:id/status", updateRouteStatus);

// Schedule management
router.post("/admin/transport/routes/:id/schedules", addSchedule);
router.put("/admin/transport/routes/:id/schedules/:scheduleId", updateSchedule);
router.delete("/admin/transport/routes/:id/schedules/:scheduleId", deleteSchedule);

// Alert management
router.post("/admin/transport/routes/:id/alerts", addAlert);
router.delete("/admin/transport/routes/:id/alerts", clearAlerts);

// User routes
router.get("/transport/routes", getUserRoutes);
router.get("/transport/routes/:id/schedules", getRouteSchedules);

export default router; // ✅ ESM default export
