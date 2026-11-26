import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminFeedback() {
    const [feedback, setFeedback] = useState([]);
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const fetchFeedback = async () => {
        try {
            const res = await axios.get(
                "http://localhost:5000/api/feedback",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );
            setFeedback(res.data);
        } catch (error) {
            alert(error.response?.data?.message || "Unable to load feedback");
        }
    };

    useEffect(() => {
        fetchFeedback();
    }, []);

    const deleteFeedback = async (id) => {
        if (!window.confirm("Delete this feedback?")) return;

        try {
            await axios.delete(
                `http://localhost:5000/api/feedback/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Feedback deleted successfully");
            fetchFeedback();
        } catch (error) {
            alert(error.response?.data?.message || "Unable to delete feedback");
        }
    };

    return (
        <div className="books-page">
            <header className="books-header">
                <h1>💬 User Feedback</h1>
                <button onClick={() => navigate("/admin")}>Dashboard</button>
            </header>

            <section className="books-heading">
                <h2>Customer Reviews</h2>
                <p>Feedback submitted by library users</p>
            </section>

            <div className="books-grid">
                {feedback.length === 0 ? (
                    <h3>No feedback available</h3>
                ) : (
                    feedback.map((item) => (
                        <div className="book-card" key={item._id}>
                            <h3>👤 {item.name}</h3>
                            <p><strong>Rating:</strong> {"⭐".repeat(item.rating)}</p>
                            <p>{item.message}</p>
                            <p>
                                <strong>Date:</strong>{" "}
                                {new Date(item.createdAt).toLocaleDateString()}
                            </p>
                            <button
                                className="delete-button"
                                onClick={() => deleteFeedback(item._id)}
                            >
                                Delete Feedback
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default AdminFeedback;