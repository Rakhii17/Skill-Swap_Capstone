const Session = require("../models/Session");
const Exchange = require("../models/Exchange");

// Create a session for an accepted exchange
const createSession = async (req, res) => {
    try {
        const { exchange, date, duration, meetingLink } = req.body;

        if (!exchange || !date || Number.isNaN(new Date(date).getTime())) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid exchange and session date"
            });
        }

        const request = await Exchange.findById(exchange);

        if (!request || request.status !== "accepted") {
            return res.status(400).json({
                success: false,
                message: "Accepted exchange request required"
            });
        }

        if (
            request.sender.toString() !== req.user.id &&
            request.receiver.toString() !== req.user.id
        ) {
            return res.status(403).json({
                success: false,
                message: "Not allowed"
            });
        }

        const session = await Session.create({
            exchange,
            date,
            duration: duration || 60,
            meetingLink: meetingLink || ""
        });

        res.status(201).json({
            success: true,
            message: "Session scheduled successfully",
            session
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get sessions belonging to the logged-in user's exchanges
const getSessions = async (req, res) => {
    try {
        const requests = await Exchange.find({
            $or: [
                { sender: req.user.id },
                { receiver: req.user.id }
            ]
        }).select("_id");

        const ids = requests.map((item) => item._id);

        const sessions = await Session.find({
            exchange: { $in: ids }
        })
            .populate({
                path: "exchange",
                populate: [
                    { path: "sender", select: "name email" },
                    { path: "receiver", select: "name email" },
                    { path: "skillOffered" },
                    { path: "skillRequested" }
                ]
            })
            .sort({ date: 1 });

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

// Update a session status
const updateSessionStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["scheduled", "completed", "cancelled"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid session status"
            });
        }

        const session = await Session.findById(req.params.id).populate("exchange");

        if (!session) {
            return res.status(404).json({
                success: false,
                message: "Session not found"
            });
        }

        const exchange = session.exchange;

        if (
            !exchange ||
            (exchange.sender.toString() !== req.user.id &&
                exchange.receiver.toString() !== req.user.id)
        ) {
            return res.status(403).json({
                success: false,
                message: "Not allowed"
            });
        }

        session.status = status;
        await session.save();

        res.status(200).json({
            success: true,
            message: "Session status updated successfully",
            session
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createSession,
    getSessions,
    updateSessionStatus
};
