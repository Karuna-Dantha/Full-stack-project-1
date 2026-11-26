import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditBook() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        author: "",
        category: "",
        description: "",
        quantity: ""
    });

    const [book, setBook] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);

    const token = localStorage.getItem("token");

    // GET EXISTING BOOK DETAILS
    useEffect(() => {
        const fetchBook = async () => {
            try {
                const response = await axios.get(
                    "http://localhost:5000/api/books"
                );

                const existingBook = response.data.find(
                    (item) => item._id === id
                );

                if (!existingBook) {
                    setMessage("Book not found");
                    return;
                }

                setBook(existingBook);

                setFormData({
                    title: existingBook.title,
                    author: existingBook.author,
                    category: existingBook.category,
                    description: existingBook.description || "",
                    quantity: existingBook.quantity
                });

            } catch (error) {
                setMessage("Unable to load book details");
            } finally {
                setLoading(false);
            }
        };

        fetchBook();
    }, [id]);

    // HANDLE INPUT CHANGES
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // UPDATE BOOK
    const handleSubmit = async (e) => {
        e.preventDefault();

        const newQuantity = Number(formData.quantity);
        const borrowedCopies = book.quantity - book.available;

        if (newQuantity < borrowedCopies) {
            setMessage(
                `At least ${borrowedCopies} copies are currently borrowed.`
            );
            return;
        }

        try {
            await axios.put(
                `http://localhost:5000/api/books/${id}`,
                {
                    ...formData,
                    quantity: newQuantity,
                    available: newQuantity - borrowedCopies
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Book updated successfully!");

            navigate("/books");

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Failed to update book"
            );
        }
    };

    if (loading) {
        return <h2>Loading book details...</h2>;
    }

    return (
        <div className="add-book-page">
            <div className="add-book-container">

                <h2>✏️ Edit Book</h2>
                <p>Update the book details below</p>

                {message && (
                    <div className="form-message">
                        {message}
                    </div>
                )}

                {book && (
                    <form onSubmit={handleSubmit}>

                        <label>Book Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />

                        <label>Author</label>
                        <input
                            type="text"
                            name="author"
                            value={formData.author}
                            onChange={handleChange}
                            required
                        />

                        <label>Category</label>
                        <input
                            type="text"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                        />

                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                        />

                        <label>Total Quantity</label>
                        <input
                            type="number"
                            name="quantity"
                            value={formData.quantity}
                            onChange={handleChange}
                            min="0"
                            required
                        />

                        <button type="submit">
                            Update Book
                        </button>

                        <button
                            type="button"
                            className="cancel-button"
                            onClick={() => navigate("/books")}
                        >
                            Cancel
                        </button>

                    </form>
                )}

            </div>
        </div>
    );
}

export default EditBook;