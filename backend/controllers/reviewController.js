const Review = require("../models/Review");
const Exchange = require("../models/Exchange");

// Add Review
const addReview = async (req, res) => {
    try {
        const { exchange, reviewee, rating, comment } = req.body;

        const request = await Exchange.findById(exchange);

        if (!request || request.status !== "completed") {
            return res.status(400).json({
                success: false,
                message: "Completed exchange required"
            });
        }

        if (request.sender.toString() !== req.user.id &&
            request.receiver.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "Not allowed"
            });
        }

        const otherUser = request.sender.toString() === req.user.id
            ? request.receiver.toString()
            : request.sender.toString();

        if (otherUser !== reviewee) {
            return res.status(400).json({
                success: false,
                message: "Invalid reviewee"
            });
        }

        const existing = await Review.findOne({
            exchange,
            reviewer: req.user.id
        });

        if (existing) {
            return res.status(400).json({
                success: false,
                message: "You have already reviewed this exchange"
            });
        }

        const review = await Review.create({
            exchange,
            reviewer: req.user.id,
            reviewee,
            rating,
            comment
        });

        res.status(201).json({
            success: true,
            message: "Review added successfully",
            review
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Reviews
const getReviews = async (req, res) => {
    try {
        const reviews = await Review.find({
            reviewee: req.params.userId
        }).populate("reviewer", "name");

        res.status(200).json({
            success: true,
            reviews
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { addReview, getReviews };