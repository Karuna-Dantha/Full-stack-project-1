
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function BorrowHistory() {
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const response = await axios.get(
                    "http://localhost:5000/api/borrow/my-history",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setHistory(response.data);
            } catch (error) {
                alert("Unable to load borrow history");
            } finally {
                setLoading(false);
            }
        };

        fetchHistory();
    }, []);

    return (
        <div className="books-page">

            <header className="books-header">
                <h1>📚 FULL STACK PROJECT</h1>

                <button onClick={() =>
                    navigate(user.role === "admin" ? "/admin" : "/user")
                }>
                    Dashboard
                </button>
            </header>

            <section className="books-heading">
                <h2>📋 Borrow History</h2>
                <p>View your borrowed and returned books</p>
            </section>

            {loading ? (
                <p className="books-message">Loading history...</p>
            ) : history.length === 0 ? (
                <div className="empty-books">
                    <h3>No Borrowing History</h3>
                    <p>You haven't borrowed any books yet.</p>
                </div>
            ) : (

                <div className="books-grid">

                    {history.map((item) => (
                        <div className="book-card" key={item._id}>

                            <div className="book-icon">📖</div>

                            <h3>
                                {item.book?.title || "Book unavailable"}
                            </h3>

                            <p>
                                <strong>Author:</strong>{" "}
                                {item.book?.author || "Unknown"}
                            </p>

                            <p>
                                <strong>Borrow Date:</strong>{" "}
                                {new Date(item.borrowDate).toLocaleDateString()}
                            </p>

                            <p>
                                <strong>Return Date:</strong>{" "}
                                {item.returnDate
                                    ? new Date(item.returnDate).toLocaleDateString()
                                    : "Not returned yet"}
                            </p>

                            <p>
                                <strong>Status:</strong>{" "}
                                <span style={{
                                    color: item.status === "borrowed"
                                        ? "orange"
                                        : "green",
                                    fontWeight: "bold"
                                }}>
                                    {item.status.toUpperCase()}
                                </span>
                            </p>

                        </div>
                    ))}

                </div>
            )}

            <footer className="books-footer">
                © 2026 FULL STACK PROJECT
            </footer>

        </div>
    );
}

export default BorrowHistory;