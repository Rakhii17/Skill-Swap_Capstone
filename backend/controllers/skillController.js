
const Skill = require("../models/Skill");

// Add Skill
const addSkill = async (req, res) => {
    try {
        const { skillName, description, category, type, level } = req.body;

        if (!skillName || !category || !type) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields"
            });
        }

        const skill = await Skill.create({
            user: req.user.id,
            skillName,
            description,
            category,
            type,
            level
        });

        res.status(201).json({
            success: true,
            message: "Skill added successfully",
            skill
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Skills
const getAllSkills = async (req, res) => {
    try {
        const skills = await Skill.find()
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: skills.length,
            skills
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Search Skills
const searchSkills = async (req, res) => {
    try {
        const { keyword } = req.query;

        const skills = await Skill.find({
            $or: [
                { skillName: { $regex: keyword || "", $options: "i" } },
                { category: { $regex: keyword || "", $options: "i" } },
                { description: { $regex: keyword || "", $options: "i" } }
            ]
        }).populate("user", "name email");

        res.status(200).json({
            success: true,
            count: skills.length,
            skills
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Skill
const updateSkill = async (req, res) => {
    try {
        const skill = await Skill.findById(req.params.id);

        if (!skill) {
            return res.status(404).json({
                success: false,
                message: "Skill not found"
            });
        }

        if (skill.user.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "You can update only your own skills"
            });
        }

        const updatedSkill = await Skill.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            message: "Skill updated successfully",
            skill: updatedSkill
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete Skill
const deleteSkill = async (req, res) => {
    try {
        const skill = await Skill.findById(req.params.id);

        if (!skill) {
            return res.status(404).json({
                success: false,
                message: "Skill not found"
            });
        }

        if (skill.user.toString() !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: "You can delete only your own skills"
            });
        }

        await Skill.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Skill deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addSkill,
    getAllSkills,
    searchSkills,
    updateSkill,
    deleteSkill
};
