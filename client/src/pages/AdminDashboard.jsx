
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API_URL from "../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {
    const location = useLocation();
    const navigate = useNavigate();

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [bookings, setBookings] = useState([]);
    const [potteryRequests, setPotteryRequests] = useState([]);

    const [loadingBookings, setLoadingBookings] = useState(false);
    const [loadingPottery, setLoadingPottery] = useState(false);

    const token = localStorage.getItem("token");

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login", { replace: true });
    };

    const fetchBookings = async () => {
        setLoadingBookings(true);
        setError("");

        try {
            const response = await fetch(
                `${API_URL}/wall-bookings/admin`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message);
                return;
            }

            setBookings(data);
        } catch (error) {
            setError("Failed to load wall bookings");
        } finally {
            setLoadingBookings(false);
        }
    };

    const fetchPotteryRequests = async () => {
        setLoadingPottery(true);
        setError("");

        try {
            const response = await fetch(
                `${API_URL}/pottery/admin`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message);
                return;
            }

            setPotteryRequests(data);
        } catch (error) {
            setError("Failed to load pottery requests");
        } finally {
            setLoadingPottery(false);
        }
    };

    const updateBooking = async (id, action) => {
        setMessage("");
        setError("");

        try {
            const response = await fetch(
                `${API_URL}/wall-bookings/${id}/${action}`,
                {
                    method: "PUT",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message);
                return;
            }

            setMessage(
                action === "confirm"
                    ? "Booking confirmed successfully!"
                    : "Booking declined successfully!"
            );

            fetchBookings();
        } catch (error) {
            setError("Failed to update booking");
        }
    };

    const updatePottery = async (id, action) => {
        setMessage("");
        setError("");

        try {
            const response = await fetch(
                `${API_URL}/pottery/${id}/${action}`,
                {
                    method: "PUT",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message);
                return;
            }

            setMessage(
                action === "accept"
                    ? "Pottery request accepted successfully!"
                    : "Pottery request declined successfully!"
            );

            fetchPotteryRequests();
        } catch (error) {
            setError("Failed to update pottery request");
        }
    };

    return (
        <div className="admin-page">
            <nav className="admin-navbar">
                <Link to="/" className="admin-brand">
                    Art Studio
                </Link>

                <div className="admin-nav-links">
                    <Link to="/admin" className="active">
                        Dashboard
                    </Link>

                    <Link to="/admin/paintings">
                        Manage Paintings
                    </Link>

                    <button
                        type="button"
                        className="admin-logout-button"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>
            </nav>

            <header className="admin-header">
                <p className="admin-eyebrow">ART STUDIO ADMINISTRATION</p>
                <h1>Admin Dashboard</h1>
                <p>Manage customer bookings and pottery requests.</p>
            </header>

            <main className="admin-content">
                {message && (
                    <div className="admin-message success">
                        {message}
                    </div>
                )}

                {error && (
                    <div className="admin-message error">
                        {error}
                    </div>
                )}

                <section className="admin-section">
                    <div className="admin-section-heading">
                        <div>
                            <p className="admin-eyebrow">CUSTOMER SERVICES</p>
                            <h2>Wall Painting Bookings</h2>
                            <p>Review and manage wall painting appointments.</p>
                        </div>

                        <button
                            className="admin-button"
                            onClick={fetchBookings}
                            disabled={loadingBookings}
                        >
                            {loadingBookings ? "Loading..." : "Load Bookings"}
                        </button>
                    </div>

                    {!loadingBookings && bookings.length === 0 && (
                        <p className="admin-empty">
                            No wall bookings found. Click Load Bookings to check.
                        </p>
                    )}

                    <div className="admin-grid">
                        {bookings.map((booking) => (
                            <article className="admin-card" key={booking._id}>
                                <div className="admin-card-top">
                                    <h3>{booking.customer?.name}</h3>
                                    <span className="admin-status">
                                        {booking.status}
                                    </span>
                                </div>

                                <p><strong>Email:</strong> {booking.customer?.email}</p>
                                <p>
                                    <strong>Date:</strong>{" "}
                                    {new Date(booking.date).toLocaleDateString()}
                                </p>
                                <p><strong>Wall Size:</strong> {booking.wallSize} sq ft</p>
                                <p><strong>Price:</strong> ₹{booking.price}</p>
                                <p><strong>Address:</strong> {booking.address}</p>

                                {booking.status === "requested" && (
                                    <div className="admin-actions">
                                        <button
                                            className="admin-button"
                                            onClick={() =>
                                                updateBooking(booking._id, "confirm")
                                            }
                                        >
                                            Confirm
                                        </button>

                                        <button
                                            className="admin-button secondary"
                                            onClick={() =>
                                                updateBooking(booking._id, "decline")
                                            }
                                        >
                                            Decline
                                        </button>
                                    </div>
                                )}
                            </article>
                        ))}
                    </div>
                </section>

                <section className="admin-section">
                    <div className="admin-section-heading">
                        <div>
                            <p className="admin-eyebrow">HANDMADE CERAMICS</p>
                            <h2>Pottery Requests</h2>
                            <p>Review custom pottery orders from customers.</p>
                        </div>

                        <button
                            className="admin-button"
                            onClick={fetchPotteryRequests}
                            disabled={loadingPottery}
                        >
                            {loadingPottery ? "Loading..." : "Load Requests"}
                        </button>
                    </div>

                    {!loadingPottery && potteryRequests.length === 0 && (
                        <p className="admin-empty">
                            No pottery requests found. Click Load Requests to check.
                        </p>
                    )}

                    <div className="admin-grid">
                        {potteryRequests.map((request) => (
                            <article className="admin-card" key={request._id}>
                                <div className="admin-card-top">
                                    <h3>{request.customer?.name}</h3>
                                    <span className="admin-status">
                                        {request.status}
                                    </span>
                                </div>

                                <p><strong>Email:</strong> {request.customer?.email}</p>
                                <p><strong>Item:</strong> {request.item}</p>
                                <p><strong>Glaze:</strong> {request.glaze}</p>
                                <p><strong>Quantity:</strong> {request.quantity}</p>
                                <p>
                                    <strong>Needed By:</strong>{" "}
                                    {new Date(request.neededBy).toLocaleDateString()}
                                </p>

                                {request.status === "requested" && (
                                    <div className="admin-actions">
                                        <button
                                            className="admin-button"
                                            onClick={() =>
                                                updatePottery(request._id, "accept")
                                            }
                                        >
                                            Accept
                                        </button>

                                        <button
                                            className="admin-button secondary"
                                            onClick={() =>
                                                updatePottery(request._id, "decline")
                                            }
                                        >
                                            Decline
                                        </button>
                                    </div>
                                )}
                            </article>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}

export default AdminDashboard;
