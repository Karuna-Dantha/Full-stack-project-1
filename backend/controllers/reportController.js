const User = require("../models/User");
const Book = require("../models/Book");
const Borrow = require("../models/Borrow");

exports.getReports = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments({ role: "user" });
        const totalBooks = await Book.countDocuments();

        const bookData = await Book.aggregate([
            {
                $group: {
                    _id: null,
                    availableBooks: { $sum: "$available" },
                    totalCopies: { $sum: "$quantity" }
                }
            }
        ]);

        const borrowedBooks = await Borrow.countDocuments({
            status: "borrowed"
        });

        const returnedBooks = await Borrow.countDocuments({
            status: "returned"
        });

        res.json({
            totalUsers,
            totalBooks,
            totalCopies: bookData[0]?.totalCopies || 0,
            availableBooks: bookData[0]?.availableBooks || 0,
            borrowedBooks,
            returnedBooks
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
