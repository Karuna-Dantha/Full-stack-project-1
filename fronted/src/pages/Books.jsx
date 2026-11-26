import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Books() {
    const [books, setBooks] = useState([]);
    const [history, setHistory] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const headers = {
        Authorization: `Bearer ${token}`
    };

    // GET BOOKS
    const fetchBooks = async () => {
        try {
            const response = await axios.get(
                "http://localhost:5000/api/books"
            );

            setBooks(response.data);
            setError("");
        } catch (err) {
            setError("Unable to load books. Please check the backend.");
        } finally {
            setLoading(false);
        }
    };

    // GET USER BORROW HISTORY
    const fetchHistory = async () => {
        if (!token || user.role === "admin") return;

        try {
            const response = await axios.get(
                "http://localhost:5000/api/borrow/my-history",
                { headers }
            );

            setHistory(response.data);
        } catch (err) {
            console.log("Unable to load borrow history");
        }
    };

    useEffect(() => {
        fetchBooks();
        fetchHistory();
    }, []);

    // BORROW BOOK
    const borrowBook = async (bookId) => {
        try {
            const response = await axios.post(
                "http://localhost:5000/api/borrow",
                { bookId },
                { headers }
            );

            alert(response.data.message);

            fetchBooks();
            fetchHistory();

        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to borrow book"
            );
        }
    };

    // RETURN BOOK
    const returnBook = async (borrowId) => {
        try {
            const response = await axios.put(
                `http://localhost:5000/api/borrow/return/${borrowId}`,
                {},
                { headers }
            );

            alert(response.data.message);

            fetchBooks();
            fetchHistory();

        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to return book"
            );
        }
    };

    // DELETE BOOK
    const deleteBook = async (id) => {
        if (!window.confirm("Are you sure you want to delete this book?")) {
            return;
        }

        try {
            await axios.delete(
                `http://localhost:5000/api/books/${id}`,
                { headers }
            );

            alert("Book deleted successfully!");

            fetchBooks();

        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Failed to delete book"
            );
        }
    };

    // SEARCH BOOKS
    const filteredBooks = books.filter((book) =>
        `${book.title} ${book.author} ${book.category}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    // CHECK WHETHER USER HAS BORROWED A BOOK
    const getBorrowedRecord = (bookId) => {
        return history.find(
            (record) =>
                record.book?._id === bookId &&
                record.status === "borrowed"
        );
    };

    return (
        <div className="books-page">

            <header className="books-header">
                <h1>📚 FULL STACK PROJECT</h1>

                <button
                    onClick={() =>
                        navigate(user.role === "admin" ? "/admin" : "/user")
                    }
                >
                    Dashboard
                </button>
            </header>

            <section className="books-heading">
                <h2>Library Books</h2>
                <p>Explore our library collection</p>

                {user.role === "admin" && (
                    <button
                        className="add-book-button"
                        onClick={() => navigate("/add-book")}
                    >
                        + Add New Book
                    </button>
                )}
            </section>

            <div className="search-box">
                <input
                    type="text"
                    placeholder="Search by title, author or category..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {loading && (
                <p className="books-message">Loading books...</p>
            )}

            {error && (
                <p className="books-error">{error}</p>
            )}

            {!loading && !error && filteredBooks.length === 0 && (
                <div className="empty-books">
                    <h3>No books found 📖</h3>
                    <p>Add books to your library or try another search.</p>
                </div>
            )}

            <div className="books-grid">

                {filteredBooks.map((book) => {

                    const borrowedRecord = getBorrowedRecord(book._id);

                    return (
                        <div className="book-card" key={book._id}>

                            <div className="book-icon">📕</div>

                            <h3>{book.title}</h3>

                            <p>
                                <strong>Author:</strong> {book.author}
                            </p>

                            <p>
                                <strong>Category:</strong> {book.category}
                            </p>

                            <p className="book-description">
                                {book.description || "No description available."}
                            </p>

                            <div className="book-availability">
                                <span>Total: {book.quantity}</span>
                                <span>Available: {book.available}</span>
                            </div>

                            {user.role === "admin" ? (

                                <div className="book-actions">

                                    <button
                                        className="edit-button"
                                        onClick={() =>
                                            navigate(`/edit-book/${book._id}`)
                                        }
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-button"
                                        onClick={() => deleteBook(book._id)}
                                    >
                                        Delete
                                    </button>

                                </div>

                            ) : (

                                <div className="book-actions">

                                    {borrowedRecord ? (

                                        <button
                                            className="edit-button"
                                            onClick={() =>
                                                returnBook(borrowedRecord._id)
                                            }
                                        >
                                            Return Book
                                        </button>

                                    ) : (

                                        <button
                                            className="edit-button"
                                            disabled={book.available <= 0}
                                            onClick={() => borrowBook(book._id)}
                                        >
                                            {book.available > 0
                                                ? "Borrow Book"
                                                : "Unavailable"}
                                        </button>

                                    )}

                                </div>

                            )}

                        </div>
                    );
                })}

            </div>

            <footer className="books-footer">
                © 2026 FULL STACK PROJECT | Online Library Management System
            </footer>

        </div>
    );
}

export default Books;