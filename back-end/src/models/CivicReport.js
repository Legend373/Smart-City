import mongoose from "mongoose";

const locationSchema = new mongoose.Schema({
    address: {
        type: String,
        required: true,
    },
    latitude: Number,
    longitude: Number,
});

const civicReportSchema = new mongoose.Schema(
    {
        userId: {
            type: String,
            required: true,
        },
        userName: {
            type: String,
            required: true,
        },
        userEmail: {
            type: String,
            required: true,
        },
        title: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        category: {
            type: String,
            enum: [
                "pothole",
                "streetlight",
                "graffiti",
                "noise",
                "parking",
                "trash",
                "sidewalk",
                "other",
            ],
            required: true,
        },
        priority: {
            type: String,
            enum: ["low", "medium", "high", "urgent"],
            default: "medium",
        },
        status: {
            type: String,
            enum: ["pending", "in-progress", "resolved", "closed", "rejected"],
            default: "pending",
        },
        location: locationSchema,
        images: {
            type: [String],
            default: [],
        },
        adminNotes: String,
        resolvedAt: Date,
    },
    {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true },
    }
);

civicReportSchema.virtual("id").get(function () {
    return this._id.toHexString();
});

const CivicReport = mongoose.model("CivicReport", civicReportSchema);

export default CivicReport;
