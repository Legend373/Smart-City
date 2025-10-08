import mongoose from "mongoose";

const { Schema } = mongoose;

const UtilitySchema = new Schema(
    {
        type: {
            type: String,
            enum: ["electricity", "water", "gas", "internet", "waste"],
            required: true,
            unique: true,
        },
        name: { type: String, required: true },
        description: { type: String },
        baseRate: { type: Number, required: true },
        unit: { type: String, required: true },
        status: {
            type: String,
            enum: ["active", "inactive"],
            default: "active",
        },
        alerts: [
            {
                id: { type: String, required: true },
                message: { type: String, required: true },
                severity: {
                    type: String,
                    enum: ["info", "warning", "critical"],
                    required: true,
                },
                createdAt: { type: Date, default: Date.now },
            },
        ],
    },
    { timestamps: true }
);

// Virtual for id
UtilitySchema.virtual("id").get(function () {
    return this._id.toHexString();
});

UtilitySchema.set("toJSON", {
    virtuals: true,
    transform: (doc, ret) => {
        ret.id = ret._id.toHexString();
        delete ret._id;
        delete ret.__v;
        return ret;
    },
});

export default mongoose.model("Utility", UtilitySchema);
