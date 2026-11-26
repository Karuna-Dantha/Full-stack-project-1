import React from "react";
import { useNavigate } from "react-router-dom";

function User() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user")) || {
        name: "Library User",
        email: "user@gmail.com"
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <div className="dashboard">

            <header className="dashboard-header">
                <h1>FULL STACK PROJECT</h1>
                <button onClick={handleLogout}>Logout</button>
            </header>

            <div className="welcome-section">
                <h2>Welcome, {user.name}!</h2>
                <p>Welcome to your Online Library Dashboard.</p>
            </div>

            <div className="dashboard-cards">

                <div className="dashboard-card">
                    <h3>📚 Browse Books</h3>
                    <p>Explore and search available books.</p>
                    <button onClick={() => navigate("/books")}>
                        View Books
                    </button>
                </div>

                <div className="dashboard-card">
                    <h3>📖 Borrow Books</h3>
                    <p>Borrow your favourite books from our library.</p>
                    <button onClick={() => navigate("/books")}>
                        Borrow Books
                    </button>
                </div>

                <div className="dashboard-card">
                    <h3>📋 Borrow History</h3>
                    <p>View your previous borrowing records.</p>
                    <button onClick={() => navigate("/history")}>
                        View History
                    </button>
                </div>

                <div className="dashboard-card">
                    <h3>💬 Feedback</h3>
                    <p>Share your experience with our library.</p>
                    <button onClick={() => navigate("/feedback")}>
                        Give Feedback
                    </button>
                </div>

            </div>

            <div className="user-information">
                <h3>My Account</h3>
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Role:</strong> User</p>
            </div>

            <footer>
                © 2026 FULL STACK PROJECT. All Rights Reserved.
            </footer>

        </div>
    );
}

export default User;