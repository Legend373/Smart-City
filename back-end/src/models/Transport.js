import mongoose from "mongoose";

const scheduleSchema = new mongoose.Schema({
    day: {
        type: String,
        required: true,
        enum: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    },
    times: {
        type: [String],
        required: true,
    },
    isActive: {
        type: Boolean,
        default: true,
    },
});

const alertSchema = new mongoose.Schema({
    alertId: String,
    message: String,
    severity: {
        type: String,
        enum: ["info", "warning", "alert"],
        default: "warning",
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const transportSchema = new mongoose.Schema(
    {
        routeId: { type: String, required: true, unique: true },
        routeName: { type: String, required: true },
        type: {
            type: String,
            enum: ["bus", "subway", "train", "ferry", "commuter_rail"],
            required: true,
        },
        direction: String,
        stopId: String,
        stopName: String,
        status: {
            type: String,
            enum: ["active", "delayed", "suspended"],
            default: "active",
        },
        schedules: [scheduleSchema],
        alerts: { type: Number, default: 0 },
        alertDetails: [alertSchema],
        favorites: { type: Number, default: 0 },
    },
    { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

transportSchema.virtual("id").get(function () {
    return this._id.toHexString();
});

const Transport = mongoose.model("Transport", transportSchema);

export default Transport;
