const Exchange = require("../models/Exchange");
const Skill = require("../models/Skill");

// Send Request
const sendRequest = async (req, res) => {
    try {
        const { receiver, skillOffered, skillRequested, message } = req.body;

        if (!receiver || !skillOffered || !skillRequested) {
            return res.status(400).json({
                success: false,
                message: "Please fill required fields"
            });
        }

        const offered = await Skill.findById(skillOffered);
        const requested = await Skill.findById(skillRequested);

        if (!offered || !requested) {
            return res.status(404).json({
                success: false,
                message: "Skill not found"
            });
        }

        if (offered.user.toString() !== req.user.id ||
            requested.user.toString() !== receiver ||
            req.user.id === receiver) {
            return res.status(400).json({
                success: false,
                message: "Invalid skill exchange details"
            });
        }

        const exchange = await Exchange.create({
            sender: req.user.id,
            receiver,
            skillOffered,
            skillRequested,
            message
        });

        res.status(201).json({
            success: true,
            message: "Exchange request sent",
            exchange
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// View My Requests
const getMyRequests = async (req, res) => {
    try {
        const requests = await Exchange.find({
            $or: [
                { sender: req.user.id },
                { receiver: req.user.id }
            ]
        })
        .populate("sender receiver", "name email")
        .populate("skillOffered skillRequested");

        res.status(200).json({
            success: true,
            requests
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Request Status
const updateRequestStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!["accepted", "rejected", "completed"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status"
            });
        }

        const request = await Exchange.findById(req.params.id);

        if (!request) {
            return res.status(404).json({
                success: false,
                message: "Request not found"
            });
        }

        if (status === "completed") {
            if (request.sender.toString() !== req.user.id &&
                request.receiver.toString() !== req.user.id) {
                return res.status(403).json({
                    success: false,
                    message: "Not allowed"
                });
            }

            if (request.status !== "accepted") {
                return res.status(400).json({
                    success: false,
                    message: "Only accepted requests can be completed"
                });
            }
        } else {
            if (request.receiver.toString() !== req.user.id ||
                request.status !== "pending") {
                return res.status(403).json({
                    success: false,
                    message: "Not allowed to update this request"
                });
            }
        }

        request.status = status;
        await request.save();

        res.status(200).json({
            success: true,
            message: "Request status updated",
            request
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    sendRequest,
    getMyRequests,
    updateRequestStatus
};