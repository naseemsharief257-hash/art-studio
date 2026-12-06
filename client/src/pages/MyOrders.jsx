
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import API_URL from "../services/api";
import "./MyOrders.css";

function MyOrders() {
    const location = useLocation();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [cancellingId, setCancellingId] = useState(null);

    // Scroll to the top whenever this page is opened.
    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant"
        });
    }, [location.pathname]);

    const fetchOrders = async () => {
        try {
            setError("");

            const token = localStorage.getItem("token");

            const response = await fetch(`${API_URL}/orders`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Unable to load orders");
                return;
            }

            setOrders(data);
        } catch (error) {
            setError("Failed to load orders. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const cancelOrder = async (id) => {
        setMessage("");
        setError("");
        setCancellingId(id);

        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `${API_URL}/orders/${id}/cancel`,
                {
                    method: "PUT",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Unable to cancel order");
                return;
            }

            setMessage("Order cancelled successfully!");

            await fetchOrders();
        } catch (error) {
            setError("Failed to cancel order. Please try again.");
        } finally {
            setCancellingId(null);
        }
    };

    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        const parsedDate = new Date(date);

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
        <div className="my-orders-page">

            {/* Navigation */}
            <nav className="orders-navbar">
                <Link to="/" className="orders-logo">
                    Art<span>Studio.</span>
                </Link>

                <div className="orders-nav-links">
                    <Link to="/customer">Dashboard</Link>
                    <Link to="/paintings">Paintings</Link>
                    <Link to="/orders" className="orders-active">
                        My Orders
                    </Link>
                </div>

                <Link to="/customer" className="orders-back-button">
                    Back to Dashboard
                </Link>
            </nav>

            {/* Hero */}
            <section className="orders-hero">
                <p>YOUR ART COLLECTION</p>

                <h1>
                    My <span>Orders.</span>
                </h1>

                <p className="orders-hero-description">
                    Keep track of your purchases and follow
                    your journey with beautiful art.
                </p>

                <div className="orders-hero-decoration">✦</div>
            </section>

            {/* Main content */}
            <main className="orders-container">

                <div className="orders-heading">
                    <div>
                        <p>YOUR PURCHASES</p>
                        <h2>Order History</h2>
                    </div>

                    <span className="orders-count">
                        {orders.length} {orders.length === 1 ? "Order" : "Orders"}
                    </span>
                </div>

                {/* Success message */}
                {message && (
                    <div className="orders-message orders-success">
                        ✦ {message}
                    </div>
                )}

                {/* Error message */}
                {error && (
                    <div className="orders-message orders-error">
                        {error}
                    </div>
                )}

                {/* Loading */}
                {loading ? (
                    <div className="orders-status">
                        <div className="orders-loader"></div>
                        <p>Loading your orders...</p>
                    </div>
                ) : orders.length === 0 ? (
                    /* Empty state */
                    <div className="orders-empty">
                        <div className="empty-decoration">✦</div>

                        <p>YOUR NEXT ARTWORK AWAITS</p>

                        <h3>No Orders Yet</h3>

                        <span>
                            You haven't purchased any artwork yet.
                            Explore our collection and discover something beautiful.
                        </span>

                        <Link to="/paintings" className="explore-orders-button">
                            Explore Paintings →
                        </Link>
                    </div>
                ) : (
                    /* Orders list */
                    <div className="orders-list">

                        {orders.map((order) => (
                            <article className="order-card" key={order._id}>

                                <div className="order-card-top">

                                    <div className="order-artwork-icon">
                                        ✦
                                    </div>

                                    <div className="order-title-section">
                                        <p>ARTWORK PURCHASE</p>

                                        <h3>
                                            {order.painting?.title || "Artwork"}
                                        </h3>

                                        <span>
                                            Order ID: {order._id}
                                        </span>
                                    </div>

                                    <div className={`order-status status-${String(order.status || "unknown").toLowerCase()}`}>
                                        <span className="status-dot"></span>
                                        {order.status || "Unknown"}
                                    </div>

                                </div>

                                <div className="order-details">

                                    <div className="order-detail-item">
                                        <span>ARTWORK</span>
                                        <strong>
                                            {order.painting?.title || "Artwork"}
                                        </strong>
                                    </div>

                                    <div className="order-detail-item">
                                        <span>PRICE</span>
                                        <strong>
                                            ₹{order.painting?.price ?? "N/A"}
                                        </strong>
                                    </div>

                                    <div className="order-detail-item">
                                        <span>ORDER STATUS</span>
                                        <strong className="order-detail-status">
                                            {order.status || "Unknown"}
                                        </strong>
                                    </div>

                                </div>

                                <div className="order-card-bottom">

                                    <p>
                                        Thank you for choosing Art Studio.
                                    </p>

                                    {order.status === "placed" && (
                                        <button
                                            className="cancel-order-button"
                                            onClick={() => cancelOrder(order._id)}
                                            disabled={cancellingId !== null}
                                        >
                                            {cancellingId === order._id
                                                ? "Cancelling..."
                                                : "Cancel Order"}
                                        </button>
                                    )}

                                </div>

                            </article>
                        ))}

                    </div>
                )}

                <div className="orders-continue">
                    <Link to="/paintings">
                        ← Continue Exploring Artwork
                    </Link>
                </div>

            </main>

            {/* Footer */}
            <footer className="orders-footer">
                <Link to="/" className="orders-logo">
                    Art<span>Studio.</span>
                </Link>

                <p>Made with creativity and love.</p>

                <p>© 2026 Art Studio. All rights reserved.</p>
            </footer>

        </div>
    );
}

export default MyOrders;
