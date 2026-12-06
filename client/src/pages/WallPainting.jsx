
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import API_URL from "../services/api";
import "./WallPainting.css";

function WallPainting() {
    const location = useLocation();

    const [date, setDate] = useState("");
    const [wallSize, setWallSize] = useState("");
    const [address, setAddress] = useState("");

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [cancellingId, setCancellingId] = useState(null);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const price = wallSize ? Number(wallSize) * 150 : 0;

    // Scroll to the top whenever this page is opened.
    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant"
        });
    }, [location.pathname]);

    const fetchBookings = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `${API_URL}/wall-bookings`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Failed to load bookings");
                return;
            }

            setBookings(data);
        } catch (error) {
            setError("Failed to load bookings");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const createBooking = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");
        setSubmitting(true);

        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `${API_URL}/wall-bookings`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        date,
                        wallSize: Number(wallSize),
                        address
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Booking failed");
                return;
            }

            setMessage(
                "Wall painting booking requested successfully!"
            );

            setDate("");
            setWallSize("");
            setAddress("");

            await fetchBookings();
        } catch (error) {
            setError("Failed to create booking");
        } finally {
            setSubmitting(false);
        }
    };

    const cancelBooking = async (id) => {
        setMessage("");
        setError("");
        setCancellingId(id);

        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `${API_URL}/wall-bookings/${id}/cancel`,
                {
                    method: "PUT",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Cancellation failed");
                return;
            }

            setMessage("Wall booking cancelled successfully!");

            await fetchBookings();
        } catch (error) {
            setError("Failed to cancel booking");
        } finally {
            setCancellingId(null);
        }
    };

    const canCancelBooking = (booking) => {
        if (booking.status === "cancelled") {
            return false;
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const bookingDate = new Date(booking.date);
        bookingDate.setHours(0, 0, 0, 0);

        const differenceInTime = bookingDate - today;
        const differenceInDays =
            differenceInTime / (1000 * 60 * 60 * 24);

        return differenceInDays >= 3;
    };

    const formatDate = (value) => {
        if (!value) return "Date unavailable";

        const parsedDate = new Date(value);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Date unavailable";
        }

        return parsedDate.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    };

    return (
        <div className="wall-page">

            {/* Navigation */}
            <nav className="wall-navbar">
                <Link to="/" className="wall-logo">
                    Art<span>Studio.</span>
                </Link>

                <div className="wall-nav-links">
                    <Link to="/customer">Dashboard</Link>
                    <Link to="/paintings">Paintings</Link>
                    <Link to="/orders">My Orders</Link>
                    <Link to="/wall-painting" className="wall-active">
                        Wall Painting
                    </Link>
                </div>

                <Link to="/customer" className="wall-back-button">
                    Dashboard
                </Link>
            </nav>

            {/* Hero */}
            <section className="wall-hero">
                <div className="wall-hero-content">
                    <p>ART FOR YOUR SPACE</p>

                    <h1>
                        Walls That Tell
                        <br />
                        <span>Your Story.</span>
                    </h1>

                    <p className="wall-hero-description">
                        Transform your walls into beautiful works of art.
                        Bring colour, imagination and creativity into
                        your everyday spaces.
                    </p>

                    <a href="#wall-booking" className="wall-hero-button">
                        Book Your Wall Art →
                    </a>
                </div>

                <div className="wall-hero-decoration">✦</div>
            </section>

            {/* Booking section */}
            <main className="wall-main">

                <section className="wall-booking-section" id="wall-booking">

                    <div className="wall-section-heading">
                        <p>MAKE YOUR SPACE BEAUTIFUL</p>
                        <h2>Book a Wall Painting</h2>
                        <span>
                            Tell us about your space and choose
                            a date for your artistic transformation.
                        </span>
                    </div>

                    <div className="wall-booking-layout">

                        {/* Booking form */}
                        <form
                            className="wall-booking-form"
                            onSubmit={createBooking}
                        >
                            <div className="wall-form-heading">
                                <span>✦</span>
                                <h3>Booking Details</h3>
                            </div>

                            <div className="wall-form-group">
                                <label htmlFor="wall-date">
                                    Painting Date
                                </label>

                                <input
                                    id="wall-date"
                                    type="date"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="wall-form-group">
                                <label htmlFor="wall-size">
                                    Wall Size (sq. ft.)
                                </label>

                                <input
                                    id="wall-size"
                                    type="number"
                                    min="10"
                                    max="500"
                                    placeholder="Enter wall size"
                                    value={wallSize}
                                    onChange={(e) => setWallSize(e.target.value)}
                                    required
                                />

                                <small>
                                    Minimum 10 sq. ft. · Maximum 500 sq. ft.
                                </small>
                            </div>

                            <div className="wall-form-group">
                                <label htmlFor="wall-address">
                                    Complete Address
                                </label>

                                <textarea
                                    id="wall-address"
                                    rows="4"
                                    placeholder="Enter your painting location"
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="wall-submit-button"
                                disabled={submitting}
                            >
                                {submitting
                                    ? "Submitting..."
                                    : "Request Booking →"}
                            </button>

                            <p className="wall-form-note">
                                Our team will review your booking request.
                            </p>
                        </form>

                        {/* Price card */}
                        <div className="wall-price-card">
                            <div className="wall-price-decoration">✦</div>

                            <p>YOUR ESTIMATED PRICE</p>

                            <h3>
                                ₹{price.toLocaleString("en-IN")}
                            </h3>

                            <span>₹150 per square foot</span>

                            <div className="wall-price-divider"></div>

                            <div className="wall-price-detail">
                                <span>Wall Size</span>
                                <strong>
                                    {wallSize ? `${wallSize} sq. ft.` : "Not selected"}
                                </strong>
                            </div>

                            <div className="wall-price-detail">
                                <span>Rate</span>
                                <strong>₹150 / sq. ft.</strong>
                            </div>

                            <div className="wall-price-detail">
                                <span>Painting Date</span>
                                <strong>
                                    {date ? formatDate(date) : "Not selected"}
                                </strong>
                            </div>

                            <div className="wall-price-note">
                                Final booking details and price are subject
                                to confirmation.
                            </div>
                        </div>

                    </div>

                    {message && (
                        <div className="wall-alert wall-success">
                            ✦ {message}
                        </div>
                    )}

                    {error && (
                        <div className="wall-alert wall-error">
                            {error}
                        </div>
                    )}

                </section>

                {/* Existing bookings */}
                <section className="wall-my-bookings">

                    <div className="wall-section-heading">
                        <p>YOUR CREATIVE JOURNEY</p>
                        <h2>My Wall Bookings</h2>
                        <span>
                            View and manage your wall painting requests.
                        </span>
                    </div>

                    {loading ? (
                        <div className="wall-loading">
                            <div className="wall-loader"></div>
                            <p>Loading your bookings...</p>
                        </div>
                    ) : bookings.length === 0 ? (
                        <div className="wall-empty">
                            <span>✦</span>
                            <h3>No Bookings Yet</h3>
                            <p>
                                Your creative transformation starts here.
                                Make your first wall painting booking today.
                            </p>
                        </div>
                    ) : (
                        <div className="wall-bookings-grid">

                            {bookings.map((booking) => (
                                <article
                                    className="wall-booking-card"
                                    key={booking._id}
                                >
                                    <div className="wall-card-top">
                                        <div>
                                            <p>WALL ART BOOKING</p>
                                            <h3>
                                                {formatDate(booking.date)}
                                            </h3>
                                        </div>

                                        <span className={`wall-status wall-status-${String(booking.status || "unknown").toLowerCase()}`}>
                                            {booking.status || "Unknown"}
                                        </span>
                                    </div>

                                    <div className="wall-booking-details">

                                        <div>
                                            <span>WALL SIZE</span>
                                            <strong>
                                                {booking.wallSize} sq. ft.
                                            </strong>
                                        </div>

                                        <div>
                                            <span>PRICE</span>
                                            <strong>
                                                ₹{booking.price}
                                            </strong>
                                        </div>

                                    </div>

                                    <div className="wall-address">
                                        <span>LOCATION</span>
                                        <p>{booking.address}</p>
                                    </div>

                                    {canCancelBooking(booking) && (
                                        <button
                                            className="wall-cancel-button"
                                            onClick={() => cancelBooking(booking._id)}
                                            disabled={cancellingId !== null}
                                        >
                                            {cancellingId === booking._id
                                                ? "Cancelling..."
                                                : "Cancel Booking"}
                                        </button>
                                    )}

                                    {!canCancelBooking(booking) &&
                                        booking.status !== "cancelled" && (
                                            <p className="wall-cannot-cancel">
                                                This booking can no longer be
                                                cancelled online.
                                            </p>
                                        )}

                                </article>
                            ))}

                        </div>
                    )}

                </section>

            </main>

            {/* Footer */}
            <footer className="wall-footer">
                <Link to="/" className="wall-logo">
                    Art<span>Studio.</span>
                </Link>

                <p>Making spaces beautiful through creativity.</p>

                <p>© 2026 Art Studio. All rights reserved.</p>
            </footer>

        </div>
    );
}

export default WallPainting;
