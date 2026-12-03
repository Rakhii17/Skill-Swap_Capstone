
const express = require("express");
const router = express.Router();

const {
    createRoadmap,
    getMyRoadmaps,
    updateMilestone,
    deleteRoadmap
} = require("../controllers/roadmapController");

const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, createRoadmap);
router.get("/", protect, getMyRoadmaps);
router.patch("/:id/milestones/:milestoneId", protect, updateMilestone);
router.delete("/:id", protect, deleteRoadmap);

module.exports = router;
