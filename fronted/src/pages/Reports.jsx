import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Reports() {
    const [data, setData] = useState({});
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const response = await axios.get(
                    "http://localhost:5000/api/reports",
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`
                        }
                    }
                );
                setData(response.data);
            } catch (error) {
                alert(error.response?.data?.message || "Unable to load reports");
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, []);

    const reports = [
        ["👥", "Total Users", data.totalUsers],
        ["📚", "Book Titles", data.totalBooks],
        ["📖", "Total Copies", data.totalCopies],
        ["✅", "Available Books", data.availableBooks],
        ["📕", "Borrowed Books", data.borrowedBooks],
        ["🔄", "Returned Books", data.returnedBooks]
    ];

    return (
        <div className="books-page">
            <header className="books-header">
                <h1>📊 Library Reports</h1>
                <button onClick={() => navigate("/admin")}>Dashboard</button>
            </header>

            <section className="books-heading">
                <h2>Library Statistics</h2>
                <p>Overview of library activities</p>
            </section>

            {loading ? (
                <p>Loading reports...</p>
            ) : (
                <div className="dashboard-cards">
                    {reports.map((item, index) => (
                        <div className="dashboard-card" key={index}>
                            <h2>{item[0]}</h2>
                            <h3>{item[1]}</h3>
                            <h2>{item[2] ?? 0}</h2>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Reports;