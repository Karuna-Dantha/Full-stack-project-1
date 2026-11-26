import React from "react";
import { useNavigate } from "react-router-dom";

function Admin() {
    const navigate = useNavigate();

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
                <h2>Admin Dashboard</h2>
                <p>Manage your Online Library Management System.</p>
            </div>

            <div className="dashboard-cards">

                <div className="dashboard-card">
                    <h3>📚 Manage Books</h3>
                    <p>Add, update, delete and view library books.</p>
                    <button onClick={() => navigate("/books")}>
                        Manage Books
                    </button>
                </div>

                <div className="dashboard-card">
                    <h3>👥 Manage Users</h3>
                    <p>View and manage registered users.</p>
                    <button onClick={() => navigate("/manage-users")}>
                        View Users
                    </button>
                </div>

                <div className="dashboard-card">
                    <h3>📖 Borrowed Books</h3>
                    <p>Monitor borrowed and returned books.</p>
                    <button onClick={() => navigate("/admin-history")}>
                        View Records
                    </button>
                </div>

                <div className="dashboard-card">
                    <h3>📊 Library Reports</h3>
                    <p>View library statistics and reports.</p>
                    <button onClick={() => navigate("/reports")}>
                        View Reports
                    </button>
                </div>

                <div className="dashboard-card">
                    <h3>💬 User Feedback</h3>
                    <p>View and manage feedback submitted by users.</p>
                    <button onClick={() => navigate("/admin-feedback")}>
                        View Feedback
                    </button>
                </div>

            </div>

            <footer>
                © 2026 FULL STACK PROJECT. All Rights Reserved.
            </footer>

        </div>
    );
}

export default Admin;