
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./CustomerDashboard.css";

function CustomerDashboard() {
    const { user, logout } = useAuth();

    return (
        <div className="customer-dashboard">

            {/* Navigation */}
            <nav className="dashboard-navbar">
                <Link to="/" className="dashboard-logo">
                    Art<span>Studio.</span>
                </Link>

                <div className="dashboard-nav-links">
                    <Link to="/customer" className="dashboard-active">
                        Dashboard
                    </Link>

                    <Link to="/paintings">Paintings</Link>
                    <Link to="/orders">My Orders</Link>
                </div>

                <div className="dashboard-user">
                    <div className="dashboard-avatar">
                        {user?.name?.charAt(0).toUpperCase() || "U"}
                    </div>

                    <span>{user?.name || "Customer"}</span>

                    <button
                        onClick={logout}
                        className="dashboard-logout"
                    >
                        Logout
                    </button>
                </div>
            </nav>

            {/* Welcome section */}
            <section className="dashboard-welcome">
                <div>
                    <p className="dashboard-eyebrow">
                        YOUR CREATIVE SPACE
                    </p>

                    <h1>
                        Welcome back,{" "}
                        <span>{user?.name || "Art Lover"}!</span>
                    </h1>

                    <p className="welcome-description">
                        Discover beautiful artwork, explore handmade
                        creations and bring more creativity into your life.
                    </p>
                </div>

                <div className="welcome-decoration">✦</div>
            </section>

            {/* Main content */}
            <main className="dashboard-main">

                <div className="dashboard-section-heading">
                    <div>
                        <p>EXPLORE ART STUDIO</p>
                        <h2>Your Creative Journey</h2>
                    </div>
                </div>

                {/* Category cards */}
                <div className="dashboard-cards">

                    {/* Paintings */}
                    <Link to="/paintings" className="dashboard-card">
                        <div className="dashboard-card-image">
                            <img
                                src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=700"
                                alt="Beautiful paintings"
                            />

                            <span className="card-number">01</span>
                        </div>

                        <div className="dashboard-card-content">
                            <p>CREATIVE EXPRESSIONS</p>
                            <h3>Explore Paintings</h3>

                            <span className="card-link">
                                Discover artwork →
                            </span>
                        </div>
                    </Link>

                    {/* Custom Pottery */}
                    <Link to="/pottery" className="dashboard-card">
                        <div className="dashboard-card-image">
                            <img
                                src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=700"
                                alt="Handmade pottery"
                            />

                            <span className="card-number">02</span>
                        </div>

                        <div className="dashboard-card-content">
                            <p>HANDMADE WITH LOVE</p>
                            <h3>Custom Pottery</h3>

                            <span className="card-link">
                                Discover pottery →
                            </span>
                        </div>
                    </Link>

                    {/* Wall Painting */}
                    <Link to="/wall-painting" className="dashboard-card">
                        <div className="dashboard-card-image">
                            <img
                                src="https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?w=700"
                                alt="Artistic wall painting"
                            />

                            <span className="card-number">03</span>
                        </div>

                        <div className="dashboard-card-content">
                            <p>ART FOR YOUR SPACE</p>
                            <h3>Wall Painting</h3>

                            <span className="card-link">
                                Explore wall art →
                            </span>
                        </div>
                    </Link>

                    {/* My Orders */}
                    <Link
                        to="/orders"
                        className="dashboard-card orders-card"
                    >
                        <div className="dashboard-card-image orders-card-image">
                            <div className="orders-card-decoration">✦</div>

                            <span className="card-number">04</span>
                        </div>

                        <div className="dashboard-card-content">
                            <p>YOUR PURCHASES</p>
                            <h3>My Orders</h3>

                            <span className="card-link">
                                View your orders →
                            </span>
                        </div>
                    </Link>

                </div>

                {/* Creative banner */}
                <section className="dashboard-banner">
                    <div>
                        <p>MADE FOR ART LOVERS</p>

                        <h2>
                            Make your world
                            <br />
                            a little more <span>beautiful.</span>
                        </h2>

                        <Link
                            to="/paintings"
                            className="banner-button"
                        >
                            Explore Artwork →
                        </Link>
                    </div>

                    <div className="banner-decoration">
                        ART
                        <span>✦</span>
                        STUDIO
                    </div>
                </section>

            </main>

            {/* Footer */}
            <footer className="dashboard-footer">
                <Link to="/" className="dashboard-logo">
                    Art<span>Studio.</span>
                </Link>

                <p>Made with creativity and love.</p>

                <p>© 2026 Art Studio. All rights reserved.</p>
            </footer>

        </div>
    );
}

export default CustomerDashboard;
