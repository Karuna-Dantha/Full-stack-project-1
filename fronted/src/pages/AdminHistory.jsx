import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminHistory() {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    useEffect(() => {
        const fetchRecords = async () => {
            try {
               const response = await axios.get(
    "http://localhost:5000/api/borrow/all",
    {
        headers: {
            Authorization: `Bearer ${token}`
        }
    }
);

console.log("Borrow Records:", response.data);
setRecords(response.data);
            } catch (error) {
                alert(error.response?.data?.message || "Unable to load records");
            } finally {
                setLoading(false);
            }
        };

        fetchRecords();
    }, []);

    return (
        <div className="books-page">
            <header className="books-header">
                <h1>📚 FULL STACK PROJECT</h1>
                <button onClick={() => navigate("/admin")}>Dashboard</button>
            </header>

            <section className="books-heading">
                <h2>Admin Borrow Records</h2>
                <p>All users' borrowing details</p>
            </section>

            {loading ? (
                <p>Loading records...</p>
            ) : records.length === 0 ? (
                <div className="empty-books">
                    <h3>No borrowing records found</h3>
                </div>
            ) : (
                <div className="books-grid">
                    {records.map((item) => (
                        <div className="book-card" key={item._id}>
                            <h3>📖 {item.book?.title || "Book unavailable"}</h3>
                            <p><strong>User:</strong> {item.user?.name || "Unknown"}</p>
                            <p><strong>Email:</strong> {item.user?.email || "Unknown"}</p>
                            <p><strong>Author:</strong> {item.book?.author || "Unknown"}</p>
                            <p><strong>Borrow Date:</strong> {new Date(item.borrowDate).toLocaleDateString()}</p>
                            <p><strong>Return Date:</strong> {item.returnDate ? new Date(item.returnDate).toLocaleDateString() : "Not returned"}</p>
                            <p><strong>Status:</strong> {item.status.toUpperCase()}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default AdminHistory;