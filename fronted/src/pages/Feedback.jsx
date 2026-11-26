import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Feedback() {
    const [message, setMessage] = useState("");
    const [rating, setRating] = useState(5);
    const navigate = useNavigate();

    const submitFeedback = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            const response = await axios.post(
                "http://localhost:5000/api/feedback",
                { message, rating },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);
            setMessage("");
            setRating(5);
        } catch (error) {
            alert(error.response?.data?.message || "Feedback submission failed");
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-box">
                <h2>💬 Submit Feedback</h2>

                <form onSubmit={submitFeedback}>
                    <label>Rating</label>
                    <select
                        value={rating}
                        onChange={(e) => setRating(Number(e.target.value))}
                    >
                        <option value="5">⭐⭐⭐⭐⭐ Excellent</option>
                        <option value="4">⭐⭐⭐⭐ Very Good</option>
                        <option value="3">⭐⭐⭐ Good</option>
                        <option value="2">⭐⭐ Fair</option>
                        <option value="1">⭐ Poor</option>
                    </select>

                    <textarea
                        placeholder="Write your feedback..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                    />

                    <button type="submit">Submit Feedback</button>
                </form>

                <button onClick={() => navigate("/user")}>
                    Back to Dashboard
                </button>
            </div>
        </div>
    );
}

export default Feedback;