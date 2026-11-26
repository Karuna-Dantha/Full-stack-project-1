const express = require("express");
const router = express.Router();

const {
    getBooks,
    addBook,
    updateBook,
    deleteBook
} = require("../controllers/bookController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// Anyone can view books
router.get("/", getBooks);

// Only logged-in admins can manage books
router.post("/", protect, adminOnly, addBook);
router.put("/:id", protect, adminOnly, updateBook);
router.delete("/:id", protect, adminOnly, deleteBook);

module.exports = router;