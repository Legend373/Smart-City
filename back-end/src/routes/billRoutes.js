import express from "express";
import {
    getAllBills,
    getUserBills,
    uploadBillsCSV,
    createBill,
    updateBill,
    markBillAsPaid,
    deleteBill,
    getBillStats,
    initializeChapaPayment,
} from "../controllers/billController.js";

const router = express.Router();

// Admin routes
router.get("/admin/bills", getAllBills);
router.post("/admin/bills/upload-csv", uploadBillsCSV);
router.post("/admin/bills", createBill);
router.put("/admin/bills/:id", updateBill);
router.delete("/admin/bills/:id", deleteBill);
router.get("/admin/bills/stats", getBillStats);

// User routes
router.get("/bills/user/:userId", getUserBills);
router.post("/bills/:id/pay", markBillAsPaid);
router.post("/initialize", initializeChapaPayment);
export default router;
