const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema({
    exchange: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Exchange",
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    duration: {
        type: Number,
        default: 60
    },
    meetingLink: {
        type: String,
        default: ""
    },
    status: {
        type: String,
        enum: ["scheduled", "completed", "cancelled"],
        default: "scheduled"
    }
}, { timestamps: true });

module.exports = mongoose.model("Session", sessionSchema);