
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import API_URL from "../services/api";
import "./Paintings.css";

function Paintings() {
    const location = useLocation();

    const [paintings, setPaintings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [buyingId, setBuyingId] = useState(null);

    // Always open this page from the top
    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant"
        });
    }, [location.pathname]);

    // Fetch available paintings
    const fetchPaintings = async () => {
        try {
            setError("");

            const token = localStorage.getItem("token");

            const response = await fetch(`${API_URL}/paintings`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Unable to load paintings");
                return;
            }

            setPaintings(data);
        } catch (error) {
            setError("Failed to load paintings. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPaintings();
    }, []);

    // Buy painting
    const buyPainting = async (id) => {
        setMessage("");
        setError("");
        setBuyingId(id);

        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `${API_URL}/paintings/${id}/buy`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || "Purchase failed");
                return;
            }

            setMessage("Painting purchased successfully!");

            await fetchPaintings();

        } catch (error) {
            setError("Purchase failed. Please try again.");
        } finally {
            setBuyingId(null);
        }
    };

    return (
        <div className="paintings-page">

            {/* Navigation */}
            <nav className="paintings-navbar">
                <Link to="/" className="paintings-logo">
                    Art<span>Studio.</span>
                </Link>

                <div className="paintings-nav-links">
                    <Link to="/customer">Dashboard</Link>

                    <Link
                        to="/paintings"
                        className="paintings-active"
                    >
                        Paintings
                    </Link>

                    <Link to="/orders">My Orders</Link>
                </div>

                <Link to="/customer" className="back-dashboard">
                    Back to Dashboard
                </Link>
            </nav>

            {/* Page heading */}
            <section className="paintings-hero">
                <p>ART • CULTURE • CREATIVITY</p>

                <h1>
                    Discover Beautiful <span>Paintings.</span>
                </h1>

                <p className="paintings-hero-description">
                    Explore our collection of beautiful artworks,
                    created to bring inspiration and elegance
                    into your everyday spaces.
                </p>

                <div className="paintings-hero-decoration">✦</div>
            </section>

            {/* Painting collection */}
            <main className="paintings-container">

                <div className="paintings-section-heading">
                    <div>
                        <p>OUR ART COLLECTION</p>
                        <h2>Available Paintings</h2>
                    </div>

                    <span>
                        {paintings.length}{" "}
                        {paintings.length === 1 ? "Artwork" : "Artworks"}
                    </span>
                </div>

                {/* Success message */}
                {message && (
                    <div className="painting-message success-message">
                        ✦ {message}
                    </div>
                )}

                {/* Error message */}
                {error && (
                    <div className="painting-message error-message">
                        {error}
                    </div>
                )}

                {/* Loading and painting collection */}
                {loading ? (
                    <div className="paintings-status">
                        <div className="painting-loader"></div>
                        <p>Discovering beautiful artworks...</p>
                    </div>
                ) : paintings.length === 0 ? (
                    <div className="paintings-empty">
                        <div>✦</div>

                        <h3>No Paintings Available</h3>

                        <p>
                            There are currently no paintings in our collection.
                            Please check again later.
                        </p>

                        <Link to="/customer">
                            Return to Dashboard →
                        </Link>
                    </div>
                ) : (
                    <div className="paintings-grid">

                        {paintings.map((painting) => (
                            <article
                                className="painting-card"
                                key={painting._id}
                            >
                                <div className="painting-image-container">
                                    <img
                                        src={painting.imageUrl}
                                        alt={painting.title}
                                        className="painting-image"
                                    />

                                    <span className="painting-label">
                                        ART COLLECTION
                                    </span>
                                </div>

                                <div className="painting-card-content">

                                    <p className="painting-artist">
                                        BY {painting.artist || "ART STUDIO"}
                                    </p>

                                    <h3>{painting.title}</h3>

                                    <p className="painting-description">
                                        {painting.description}
                                    </p>

                                    <div className="painting-card-bottom">
                                        <div>
                                            <span className="price-label">
                                                PRICE
                                            </span>

                                            <p className="painting-price">
                                                ₹{painting.price}
                                            </p>
                                        </div>

                                        <button
                                            className="buy-painting-btn"
                                            onClick={() => buyPainting(painting._id)}
                                            disabled={buyingId !== null}
                                        >
                                            {buyingId === painting._id
                                                ? "Processing..."
                                                : "Buy Painting →"}
                                        </button>
                                    </div>

                                </div>
                            </article>
                        ))}

                    </div>
                )}

            </main>

            {/* Footer */}
            <footer className="paintings-footer">
                <Link to="/" className="paintings-logo">
                    Art<span>Studio.</span>
                </Link>

                <p>Made with creativity and love.</p>
                <p>© 2026 Art Studio. All rights reserved.</p>
            </footer>

        </div>
    );
}

export default Paintings;
