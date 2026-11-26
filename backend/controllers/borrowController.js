const Borrow = require("../models/Borrow");
const Book = require("../models/Book");

// BORROW BOOK
exports.borrowBook = async (req, res) => {
    try {
        const { bookId } = req.body;

        const book = await Book.findById(bookId);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        if (book.available <= 0) {
            return res.status(400).json({
                message: "Book is currently unavailable"
            });
        }

        book.available -= 1;
        await book.save();

        const borrow = await Borrow.create({
            user: req.user._id,
            book: book._id
        });

        res.status(201).json({
            message: "Book borrowed successfully",
            borrow
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// RETURN BOOK
exports.returnBook = async (req, res) => {
    try {
        const borrow = await Borrow.findOne({
            _id: req.params.id,
            user: req.user._id,
            status: "borrowed"
        });

        if (!borrow) {
            return res.status(404).json({
                message: "Borrow record not found"
            });
        }

        const book = await Book.findById(borrow.book);

        if (book) {
            book.available += 1;
            await book.save();
        }

        borrow.status = "returned";
        borrow.returnDate = new Date();

        await borrow.save();

        res.status(200).json({
            message: "Book returned successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// GET USER BORROW HISTORY
exports.getMyBorrowHistory = async (req, res) => {
    try {
        const history = await Borrow.find({
            user: req.user._id
        })
        .populate("book")
        .sort({ createdAt: -1 });

        res.status(200).json(history);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// GET ALL BORROW RECORDS (ADMIN)
exports.getAllBorrowHistory = async (req, res) => {
    try {
        const history = await Borrow.find()
            .populate("user", "name email")
            .populate("book")
            .sort({ createdAt: -1 });

        res.status(200).json(history);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};