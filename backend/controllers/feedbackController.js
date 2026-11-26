const Feedback = require("../models/Feedback");

// ADD FEEDBACK
exports.addFeedback = async (req, res) => {
    try {
        const { message, rating } = req.body;

        if (!message) {
            return res.status(400).json({
                message: "Please enter feedback"
            });
        }

        const feedback = await Feedback.create({
            user: req.user._id,
            name: req.user.name,
            message,
            rating
        });

        res.status(201).json({
            message: "Feedback submitted successfully",
            feedback
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET ALL FEEDBACK (ADMIN)
exports.getAllFeedback = async (req, res) => {
    try {
        const feedback = await Feedback.find()
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json(feedback);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// DELETE FEEDBACK (ADMIN)
exports.deleteFeedback = async (req, res) => {
    try {
        const feedback = await Feedback.findByIdAndDelete(req.params.id);

        if (!feedback) {
            return res.status(404).json({
                message: "Feedback not found"
            });
        }

        res.status(200).json({
            message: "Feedback deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};