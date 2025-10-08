import Utility from "../models/Utility.js";

// Get all utilities
export const getAllUtilities = async (req, res) => {
    try {
        const utilities = await Utility.find();
        res.json(utilities);
    } catch (error) {
        res.status(500).json({ message: "Error fetching utilities", error });
    }
};

// Get single utility
export const getUtility = async (req, res) => {
    try {
        const { id } = req.params;
        const utility = await Utility.findById(id);

        if (!utility) {
            return res.status(404).json({ message: "Utility not found" });
        }

        res.json(utility);
    } catch (error) {
        res.status(500).json({ message: "Error fetching utility", error });
    }
};

// Create utility
export const createUtility = async (req, res) => {
    try {
        const utility = new Utility(req.body);
        await utility.save();
        res.status(201).json(utility);
    } catch (error) {
        res.status(500).json({ message: "Error creating utility", error });
    }
};

// Update utility
export const updateUtility = async (req, res) => {
    try {
        const { id } = req.params;
        const utility = await Utility.findByIdAndUpdate(id, req.body, { new: true });

        if (!utility) {
            return res.status(404).json({ message: "Utility not found" });
        }

        res.json(utility);
    } catch (error) {
        res.status(500).json({ message: "Error updating utility", error });
    }
};

// Delete utility
export const deleteUtility = async (req, res) => {
    try {
        const { id } = req.params;
        const utility = await Utility.findByIdAndDelete(id);

        if (!utility) {
            return res.status(404).json({ message: "Utility not found" });
        }

        res.json({ message: "Utility deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting utility", error });
    }
};

// Add alert to utility
export const addUtilityAlert = async (req, res) => {
    try {
        const { id } = req.params;
        const { message, severity } = req.body;

        const utility = await Utility.findById(id);
        if (!utility) return res.status(404).json({ message: "Utility not found" });

        utility.alerts.push({
            id: Date.now().toString(),
            message,
            severity,
            createdAt: new Date(),
        });

        await utility.save();
        res.json(utility);
    } catch (error) {
        res.status(500).json({ message: "Error adding alert", error });
    }
};

// Remove alert from utility
export const removeUtilityAlert = async (req, res) => {
    try {
        const { id, alertId } = req.params;

        const utility = await Utility.findById(id);
        if (!utility) return res.status(404).json({ message: "Utility not found" });

        utility.alerts = utility.alerts.filter((alert) => alert.id !== alertId);
        await utility.save();
        res.json(utility);
    } catch (error) {
        res.status(500).json({ message: "Error removing alert", error });
    }
};
