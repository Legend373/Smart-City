import mongoose from "mongoose"

const eventSchema = new mongoose.Schema(
    {
        eventId: {
            type: String,
            unique: true,
        },
        title: {
            type: String,
            required: true,
        },
        description: String,
        category: {
            type: String,
            enum: ["community", "sports", "arts", "education", "government", "other"],
        },
        location: {
            venue: String,
            address: String,
            latitude: Number,
            longitude: Number,
        },
        startDate: {
            type: Date,
            required: true,
        },
        endDate: Date,
        organizer: {
            name: String,
            contact: String,
        },
        ticketInfo: {
            isFree: Boolean,
            price: Number,
            url: String,
        },
        images: [String],
        attendees: [
            {
                userId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: "User",
                },
                status: {
                    type: String,
                    enum: ["interested", "going"],
                },
            },
        ],
    },
    {
        timestamps: true,
    },
)

const Event = mongoose.model("Event", eventSchema)

export default Event
