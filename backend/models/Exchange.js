const mongoose = require("mongoose");

const exchangeSchema = new mongoose.Schema({
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    receiver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    skillOffered: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Skill",
        required: true
    },
    skillRequested: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Skill",
        required: true
    },
    message: {
        type: String,
        default: ""
    },
    status: {
        type: String,
        enum: ["pending", "accepted", "rejected", "completed"],
        default: "pending"
    }
}, { timestamps: true });

module.exports = mongoose.model("Exchange", exchangeSchema);