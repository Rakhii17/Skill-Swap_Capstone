
const Roadmap = require("../models/Roadmap");

// Create a roadmap
const createRoadmap = async (req, res) => {
    try {
        const { title, description, duration, milestones } = req.body;

        if (!title || !duration || !milestones || milestones.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide a title, duration and milestones"
            });
        }

        const roadmap = await Roadmap.create({
            user: req.user.id,
            title,
            description,
            duration,
            milestones
        });

        res.status(201).json({
            success: true,
            message: "Roadmap created successfully",
            roadmap
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get logged-in user's roadmaps
const getMyRoadmaps = async (req, res) => {
    try {
        const roadmaps = await Roadmap.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: roadmaps.length,
            roadmaps
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update milestone completion
const updateMilestone = async (req, res) => {
    try {
        const { completed } = req.body;

        if (typeof completed !== "boolean") {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid completion status"
            });
        }

        const roadmap = await Roadmap.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!roadmap) {
            return res.status(404).json({
                success: false,
                message: "Roadmap not found"
            });
        }

        const milestone = roadmap.milestones.id(req.params.milestoneId);

        if (!milestone) {
            return res.status(404).json({
                success: false,
                message: "Milestone not found"
            });
        }

        milestone.completed = completed;
        await roadmap.save();

        res.status(200).json({
            success: true,
            message: "Milestone updated successfully",
            roadmap
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete a roadmap
const deleteRoadmap = async (req, res) => {
    try {
        const roadmap = await Roadmap.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!roadmap) {
            return res.status(404).json({
                success: false,
                message: "Roadmap not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Roadmap deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createRoadmap,
    getMyRoadmaps,
    updateMilestone,
    deleteRoadmap
};
