import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddBook() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        author: "",
        category: "",
        description: "",
        quantity: ""
    });

    const [message, setMessage] = useState("");

    const token = localStorage.getItem("token");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post(
                "http://localhost:5000/api/books",
                {
                    ...formData,
                    quantity: Number(formData.quantity)
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setMessage("Book added successfully!");

            setTimeout(() => {
                navigate("/books");
            }, 1000);

        } catch (error) {
            setMessage(error.response?.data?.message || "Failed to add book");
        }
    };

    return (
        <div className="add-book-page">
            <div className="add-book-container">

                <h2>📚 Add New Book</h2>
                <p>Enter the book details below</p>

                {message && <div className="form-message">{message}</div>}

                <form onSubmit={handleSubmit}>

                    <label>Book Title</label>
                    <input
                        type="text"
                        name="title"
                        placeholder="Enter book title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />

                    <label>Author</label>
                    <input
                        type="text"
                        name="author"
                        placeholder="Enter author name"
                        value={formData.author}
                        onChange={handleChange}
                        required
                    />

                    <label>Category</label>
                    <input
                        type="text"
                        name="category"
                        placeholder="Enter book category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    />

                    <label>Description</label>
                    <textarea
                        name="description"
                        placeholder="Enter book description"
                        value={formData.description}
                        onChange={handleChange}
                    />

                    <label>Quantity</label>
                    <input
                        type="number"
                        name="quantity"
                        placeholder="Enter number of copies"
                        value={formData.quantity}
                        onChange={handleChange}
                        min="0"
                        required
                    />

                    <button type="submit">Add Book</button>

                    <button
                        type="button"
                        className="cancel-button"
                        onClick={() => navigate("/books")}
                    >
                        Cancel
                    </button>

                </form>
            </div>
        </div>
    );
}

export default AddBook;