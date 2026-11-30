const Session = require("../models/Session");
const Exchange = require("../models/Exchange");

// Create Session
const createSession = async (req, res) => {
    try {
        const { exchange, date, duration, meetingLink } = req.body;

        const request = await Exchange.findById(exchange);

        if (!request || request.status !== "accepted") {
            return res.status(400).json({
                success: false,
                message: "Accepted exchange request required"
            });
        }

        if (request.sender.toString() !== req.user.id &&
            request.receiver.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "Not allowed"
            });
        }

        const session = await Session.create({
            exchange,
            date,
            duration,
            meetingLink
        });

        res.status(201).json({
            success: true,
            session
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Sessions
const getSessions = async (req, res) => {
    try {
        const requests = await Exchange.find({
            $or: [
                { sender: req.user.id },
                { receiver: req.user.id }
            ]
        }).select("_id");

        const ids = requests.map(item => item._id);

        const sessions = await Session.find({
            exchange: { $in: ids }
        }).populate("exchange");

        res.status(200).json({
            success: true,
            sessions
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { createSession, getSessions };