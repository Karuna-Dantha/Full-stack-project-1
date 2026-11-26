const express = require("express");
const router = express.Router();

const {
    addFeedback,
    getAllFeedback,
    deleteFeedback
} = require("../controllers/feedbackController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// User submits feedback
router.post("/", protect, addFeedback);

// Admin views all feedback
router.get("/", protect, adminOnly, getAllFeedback);

// Admin deletes feedback
router.delete("/:id", protect, adminOnly, deleteFeedback);

module.exports = router;