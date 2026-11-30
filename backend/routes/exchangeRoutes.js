const express = require("express");
const router = express.Router();

const {
    sendRequest,
    getMyRequests,
    updateRequestStatus
} = require("../controllers/exchangeController");

const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, sendRequest);
router.get("/", protect, getMyRequests);
router.put("/:id", protect, updateRequestStatus);

module.exports = router;