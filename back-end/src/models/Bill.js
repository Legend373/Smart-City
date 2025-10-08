import mongoose from "mongoose";

const { Schema } = mongoose;

const BillSchema = new Schema(
    {
        userId: { type: String, required: true, index: true },
        userEmail: { type: String, required: true },
        utilityType: {
            type: String,
            enum: ["electricity", "water", "gas", "internet", "waste"],
            required: true,
        },
        amount: { type: Number, required: true },
        dueDate: { type: Date, required: true },
        status: {
            type: String,
            enum: ["pending", "paid", "overdue"],
            default: "pending",
        },
        billingPeriod: {
            start: { type: Date, required: true },
            end: { type: Date, required: true },
        },
        usage: { type: Number },
        unit: { type: String },
        reminderSent: { type: Boolean, default: false },
        paidAt: { type: Date },
        paymentMethod: { type: String },
        stripePaymentIntentId: { type: String },
    },
    { timestamps: true }
);

// Virtual for id
BillSchema.virtual("id").get(function () {
    return this._id.toHexString();
});

BillSchema.set("toJSON", {
    virtuals: true,
    transform: (doc, ret) => {
        ret.id = ret._id.toHexString();
        delete ret._id;
        delete ret.__v;
        return ret;
    },
});

export default mongoose.model("Bill", BillSchema);
