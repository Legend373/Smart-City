import CivicReport from "../models/CivicReport.js";
import multer from "multer";
import cloudinary from "../config/cloudinary.js";
//import CivicReport from "../models/CivicReport.js";

// Multer setup for parsing multipart/form-data
const storage = multer.memoryStorage();
export const upload = multer({ storage });

// Admin Routes - Manage all civic reports
export const getAllReports = async (req, res) => {
    try {
        const reports = await CivicReport.find().sort({ createdAt: -1 });
        const transformedReports = reports.map((report) => {
            const obj = report.toObject();
            return {
                ...obj,
                id: obj._id.toString(),
            };
        });
        res.status(200).json({
            success: true,
            data: transformedReports,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to fetch reports",
        });
    }
};

export const getReportById = async (req, res) => {
    try {
        const { id } = req.params;
        const report = await CivicReport.findById(id);

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found",
            });
        }

        const obj = report.toObject();
        res.status(200).json({
            success: true,
            data: {
                ...obj,
                id: obj._id.toString(),
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to fetch report",
        });
    }
};
export const createReport = async (req, res) => {
    try {
        const { title, description, category, priority, location, userId, userName, userEmail } = req.body;

        // Parse location if stringified
        const parsedLocation = typeof location === "string" ? JSON.parse(location) : location;

        // Validate required fields
        if (!title || !description || !category || !parsedLocation?.address) {
            return res.status(400).json({ success: false, message: "Title, description, type, and location are required" });
        }

        // Handle uploaded files
        const images = req.files ? req.files.map((file) => file.originalname) : [];

        // Create report
        const newReport = await CivicReport.create({
            userId,
            userName,
            userEmail,
            title,
            description,
            category,
            priority,
            location: parsedLocation,
            images,
        });

        res.status(201).json({ success: true, data: newReport });
    } catch (error) {
        console.error("🔥 Error creating report:", error);
        res.status(500).json({ success: false, message: error.message || "General Error" });
    }
};
export const updateReport = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const report = await CivicReport.findByIdAndUpdate(id, updates, {
            new: true,
            runValidators: true,
        });

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found",
            });
        }

        const obj = report.toObject();
        res.status(200).json({
            success: true,
            data: {
                ...obj,
                id: obj._id.toString(),
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to update report",
        });
    }
};

export const updateReportStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, adminNotes } = req.body;

        const updateData = { status };

        if (status === "resolved" || status === "closed") {
            updateData.resolvedAt = new Date();
        }

        if (adminNotes) {
            updateData.adminNotes = adminNotes;
        }

        const report = await CivicReport.findByIdAndUpdate(id, updateData, {
            new: true,
            runValidators: true,
        });

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found",
            });
        }

        const obj = report.toObject();
        res.status(200).json({
            success: true,
            data: {
                ...obj,
                id: obj._id.toString(),
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to update status",
        });
    }
};

export const deleteReport = async (req, res) => {
    try {
        const { id } = req.params;
        const report = await CivicReport.findByIdAndDelete(id);

        if (!report) {
            return res.status(404).json({
                success: false,
                message: "Report not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Report deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to delete report",
        });
    }
};

export const getReportsByStatus = async (req, res) => {
    try {
        const { status } = req.params;
        const reports = await CivicReport.find({ status }).sort({ createdAt: -1 });

        const transformedReports = reports.map((report) => {
            const obj = report.toObject();
            return {
                ...obj,
                id: obj._id.toString(),
            };
        });

        res.status(200).json({
            success: true,
            data: transformedReports,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to fetch reports",
        });
    }
};

// User Routes - View own reports
export const getUserReports = async (req, res) => {
    try {
        const { userId } = req.params;
        const reports = await CivicReport.find({ userId }).sort({ createdAt: -1 });

        const transformedReports = reports.map((report) => {
            const obj = report.toObject();
            return {
                ...obj,
                id: obj._id.toString(),
            };
        });

        res.status(200).json({
            success: true,
            data: transformedReports,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to fetch user reports",
        });
    }
};

// Get report statistics
export const getReportStats = async (req, res) => {
    try {
        const total = await CivicReport.countDocuments();
        const pending = await CivicReport.countDocuments({ status: "pending" });
        const inProgress = await CivicReport.countDocuments({ status: "in-progress" });
        const resolved = await CivicReport.countDocuments({ status: "resolved" });

        res.status(200).json({
            success: true,
            data: {
                total,
                pending,
                inProgress,
                resolved,
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to fetch statistics",
        });
    }
};
