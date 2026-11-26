import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ManageUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    const fetchUsers = async () => {
        try {
            const response = await axios.get(
                "http://localhost:5000/api/users",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setUsers(response.data);
        } catch (error) {
            alert(error.response?.data?.message || "Unable to load users");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const deleteUser = async (id) => {
        if (!window.confirm("Are you sure you want to delete this user?")) {
            return;
        }

        try {
            const response = await axios.delete(
                `http://localhost:5000/api/users/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert(response.data.message);
            fetchUsers();
        } catch (error) {
            alert(error.response?.data?.message || "Unable to delete user");
        }
    };

    return (
        <div className="books-page">

            <header className="books-header">
                <h1>📚 FULL STACK PROJECT</h1>
                <button onClick={() => navigate("/admin")}>
                    Dashboard
                </button>
            </header>

            <section className="books-heading">
                <h2>👥 Manage Users</h2>
                <p>View and manage registered users</p>
            </section>

            {loading ? (
                <p>Loading users...</p>
            ) : users.length === 0 ? (
                <div className="empty-books">
                    <h3>No users found</h3>
                </div>
            ) : (
                <div className="books-grid">
                    {users.map((user) => (
                        <div className="book-card" key={user._id}>
                            <div className="book-icon">👤</div>

                            <h3>{user.name}</h3>

                            <p><strong>Email:</strong> {user.email}</p>

                            <p><strong>Role:</strong> {user.role}</p>

                            <p>
                                <strong>Joined:</strong>{" "}
                                {new Date(user.createdAt).toLocaleDateString()}
                            </p>

                            {user.role !== "admin" && (
                                <button
                                    className="delete-button"
                                    onClick={() => deleteUser(user._id)}
                                >
                                    Delete User
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}

        </div>
    );
}

export default ManageUsers;