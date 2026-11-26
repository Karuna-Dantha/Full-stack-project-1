const express = require("express");

const router = express.Router();

const {
    borrowBook,
    returnBook,
    getMyBorrowHistory,
    getAllBorrowHistory
} = require("../controllers/borrowController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

router.post("/", protect, borrowBook);

router.put("/return/:id", protect, returnBook);

router.get("/my-history", protect, getMyBorrowHistory);

router.get("/all", protect, adminOnly, getAllBorrowHistory);

module.exports = router;