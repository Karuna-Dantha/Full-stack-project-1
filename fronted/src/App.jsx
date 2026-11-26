import BorrowHistory from "./pages/History";
import AdminHistory from "./pages/AdminHistory";
import ManageUsers from "./pages/ManageUsers";
import Feedback from "./pages/Feedback";
import Reports from "./pages/Reports";
import AdminFeedback from "./pages/AdminFeedback";
import React from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import User from "./pages/User";
import Admin from "./pages/Admin";
import Books from "./pages/Books";
import AddBook from "./pages/AddBook";
import EditBook from "./pages/EditBook";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route
                    path="/"
                    element={<Navigate to="/login" />}
                />

                <Route path="/login" element={<Login />} />

                <Route path="/signup" element={<Signup />} />

                <Route path="/user" element={<User />} />

                <Route path="/admin" element={<Admin />} />

                <Route path="/books" element={<Books />} />

                <Route path="/add-book" element={<AddBook />} />
<Route path="/history" element={<BorrowHistory />} />
<Route path="/admin-history" element={<AdminHistory />} />
<Route path="/manage-users" element={<ManageUsers />} />
<Route path="/feedback" element={<Feedback />} />
<Route path="/reports" element={<Reports />} />
<Route path="/admin-feedback" element={<AdminFeedback />} />
                <Route
                    path="/edit-book/:id"
                    element={<EditBook />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;