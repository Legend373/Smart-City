import Transport from "../models/Transport.js";

// Admin Routes - Manage all transport routes
export const getAllRoutes = async (req, res) => {
    try {
        const routes = await Transport.find().sort({ createdAt: -1 });
        const transformedRoutes = routes.map((route) => {
            const obj = route.toObject();
            return {
                ...obj,
                id: obj._id.toString(),
            };
        });
        res.status(200).json({
            success: true,
            data: transformedRoutes,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to fetch routes",
        });
    }
};

export const createRoute = async (req, res) => {
    try {
        const { routeId, routeName, type, direction, stopId, stopName } = req.body;

        const existingRoute = await Transport.findOne({ routeId });
        if (existingRoute) {
            return res.status(400).json({
                success: false,
                message: "Route with this ID already exists",
            });
        }

        const route = await Transport.create({
            routeId,
            routeName,
            type,
            direction,
            stopId,
            stopName,
            status: "active",
            alerts: 0,
            favorites: 0,
        });

        const obj = route.toObject();
        res.status(201).json({
            success: true,
            data: {
                ...obj,
                id: obj._id.toString(),
            },
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to create route",
        });
    }
};

export const updateRoute = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const route = await Transport.findByIdAndUpdate(id, updates, {
            new: true,
            runValidators: true,
        });

        if (!route) {
            return res.status(404).json({
                success: false,
                message: "Route not found",
            });
        }

        res.status(200).json({
            success: true,
            data: route,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to update route",
        });
    }
};

export const deleteRoute = async (req, res) => {
    try {
        const { id } = req.params;

        const route = await Transport.findByIdAndDelete(id);

        if (!route) {
            return res.status(404).json({
                success: false,
                message: "Route not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Route deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to delete route",
        });
    }
};

export const updateRouteStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const route = await Transport.findByIdAndUpdate(
            id,
            { status },
            { new: true, runValidators: true }
        );

        if (!route) {
            return res.status(404).json({
                success: false,
                message: "Route not found",
            });
        }

        res.status(200).json({
            success: true,
            data: route,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to update status",
        });
    }
};

// Schedule Management
export const addSchedule = async (req, res) => {
    try {
        const { id } = req.params;
        const { day, times, isActive } = req.body;

        const route = await Transport.findById(id);

        if (!route) {
            return res.status(404).json({
                success: false,
                message: "Route not found",
            });
        }

        route.schedules.push({ day, times, isActive });
        await route.save();

        res.status(200).json({
            success: true,
            data: route,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to add schedule",
        });
    }
};

export const updateSchedule = async (req, res) => {
    try {
        const { id, scheduleId } = req.params;
        const updates = req.body;

        const route = await Transport.findById(id);

        if (!route) {
            return res.status(404).json({
                success: false,
                message: "Route not found",
            });
        }

        const schedule = route.schedules.id(scheduleId);
        if (!schedule) {
            return res.status(404).json({
                success: false,
                message: "Schedule not found",
            });
        }

        Object.assign(schedule, updates);
        await route.save();

        res.status(200).json({
            success: true,
            data: route,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to update schedule",
        });
    }
};

export const deleteSchedule = async (req, res) => {
    try {
        const { id, scheduleId } = req.params;

        const route = await Transport.findById(id);

        if (!route) {
            return res.status(404).json({
                success: false,
                message: "Route not found",
            });
        }

        route.schedules.pull(scheduleId);
        await route.save();

        res.status(200).json({
            success: true,
            data: route,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to delete schedule",
        });
    }
};

// Alert Management
export const addAlert = async (req, res) => {
    try {
        const { id } = req.params;
        const { message, severity } = req.body;

        const route = await Transport.findById(id);

        if (!route) {
            return res.status(404).json({
                success: false,
                message: "Route not found",
            });
        }

        route.alerts += 1;
        route.alertDetails.push({
            alertId: `alert-${Date.now()}`,
            message,
            severity: severity || "warning",
            createdAt: new Date(),
        });

        await route.save();

        res.status(200).json({
            success: true,
            data: route,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to add alert",
        });
    }
};

export const clearAlerts = async (req, res) => {
    try {
        const { id } = req.params;

        const route = await Transport.findByIdAndUpdate(
            id,
            { alerts: 0, alertDetails: [] },
            { new: true }
        );

        if (!route) {
            return res.status(404).json({
                success: false,
                message: "Route not found",
            });
        }

        res.status(200).json({
            success: true,
            data: route,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to clear alerts",
        });
    }
};

// User Routes
export const getUserRoutes = async (req, res) => {
    try {
        const routes = await Transport.find({ status: { $ne: "suspended" } })
            .select("-alertDetails")
            .sort({ routeName: 1 });

        res.status(200).json({
            success: true,
            data: routes,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to fetch routes",
        });
    }
};

export const getRouteSchedules = async (req, res) => {
    try {
        const { id } = req.params;

        const route = await Transport.findById(id).select(
            "schedules routeName routeId"
        );

        if (!route) {
            return res.status(404).json({
                success: false,
                message: "Route not found",
            });
        }

        res.status(200).json({
            success: true,
            data: route,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Failed to fetch schedules",
        });
    }
};
