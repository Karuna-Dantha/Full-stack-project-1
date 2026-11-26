const Book = require("../models/Book");

// GET ALL BOOKS
exports.getBooks = async (req, res) => {
    try {
        const books = await Book.find().sort({ createdAt: -1 });
        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ADD BOOK
exports.addBook = async (req, res) => {
    try {
        const { title, author, category, description, quantity } = req.body;

        if (!title || !author || !category || quantity === undefined) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        const book = await Book.create({
            title,
            author,
            category,
            description,
            quantity,
            available: quantity
        });

        res.status(201).json({
            message: "Book added successfully",
            book
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE BOOK
exports.updateBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.status(200).json({
            message: "Book updated successfully",
            book
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE BOOK
exports.deleteBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) {
            return res.status(404).json({ message: "Book not found" });
        }

        res.status(200).json({
            message: "Book deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};