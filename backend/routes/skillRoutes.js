const express = require("express");
const router = express.Router();

const {
    addSkill,
    getAllSkills,
    searchSkills,
    updateSkill,
    deleteSkill
} = require("../controllers/skillController");

const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, addSkill);
router.get("/", getAllSkills);
router.get("/search", searchSkills);
router.put("/:id", protect, updateSkill);
router.delete("/:id", protect, deleteSkill);

module.exports = router;