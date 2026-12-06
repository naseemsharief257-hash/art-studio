
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const handleScroll = () => {
            const sections = ["home", "collections", "about"];
            let current = "home";

            sections.forEach((section) => {
                const element = document.getElementById(section);

                if (
                    element &&
                    element.getBoundingClientRect().top <= 180
                ) {
                    current = section;
                }
            });

            setActiveSection(current);
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <div className="home-page">

            {/* Navigation */}
            <nav className="home-navbar">
                <Link to="/" className="home-logo">
                    Art<span>Studio.</span>
                </Link>

                <div className="home-nav-links">
                    <a
                        href="#home"
                        className={activeSection === "home" ? "active" : ""}
                        aria-current={activeSection === "home" ? "location" : undefined}
                    >
                        Home
                    </a>

                    <a
                        href="#collections"
                        className={activeSection === "collections" ? "active" : ""}
                        aria-current={activeSection === "collections" ? "location" : undefined}
                    >
                        Collections
                    </a>

                    <a
                        href="#about"
                        className={activeSection === "about" ? "active" : ""}
                        aria-current={activeSection === "about" ? "location" : undefined}
                    >
                        About
                    </a>
                </div>

                <div className="home-nav-buttons">
                    <Link to="/login" className="nav-login">
                        Sign In
                    </Link>

                    <Link to="/register" className="nav-register">
                        Create Account
                    </Link>
                </div>
            </nav>

            {/* Hero */}
            <section className="hero-section" id="home">
                <div className="hero-content">
                    <p className="hero-small-title">
                        ART • CULTURE • CREATIVITY
                    </p>

                    <h1>
                        Every Artwork
                        <br />
                        Tells a <span>Story.</span>
                    </h1>

                    <p className="hero-description">
                        Discover beautiful paintings, handmade pottery
                        and artistic creations that bring your spaces to life.
                    </p>

                    <div className="hero-buttons">
                        <Link to="/register" className="hero-primary-btn">
                            Explore Collection →
                        </Link>

                        <Link to="/login" className="hero-secondary-btn">
                            Sign In
                        </Link>
                    </div>

                    <div className="hero-note">
                        <span>✦</span>
                        Celebrating the beauty of Indian art
                    </div>
                </div>

                <div className="hero-image">
                    <img
                        src="https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=1000"
                        alt="Beautiful art painting"
                    />

                    <div className="image-caption">
                        <span>ART COLLECTION</span>
                        <p>Creativity beyond boundaries</p>
                    </div>
                </div>
            </section>

            {/* Collections */}
            <section
                className="collections-section"
                id="collections"
            >
                <div className="section-heading">
                    <p>EXPLORE OUR WORLD</p>
                    <h2>Art That Inspires</h2>
                    <span>
                        Find something beautiful for every corner of your life.
                    </span>
                </div>

                <div className="collection-grid">

                    <div className="collection-card">
                        <img
                            src="https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=700"
                            alt="Traditional painting"
                        />

                        <div className="collection-info">
                            <p>01 / CREATIVE EXPRESSIONS</p>
                            <h3>Beautiful Paintings</h3>
                            <Link to="/login">
                                Explore Collection →
                            </Link>
                        </div>
                    </div>

                    <div className="collection-card">
                        <img
                            src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=700"
                            alt="Handmade pottery"
                        />

                        <div className="collection-info">
                            <p>02 / HANDMADE WITH LOVE</p>
                            <h3>Custom Pottery</h3>
                            <Link to="/login">
                                Discover More →
                            </Link>
                        </div>
                    </div>

                    <div className="collection-card">
                        <img
                            src="https://images.unsplash.com/photo-1579783901586-d88db74b4fe4?w=700"
                            alt="Wall art"
                        />

                        <div className="collection-info">
                            <p>03 / ART FOR YOUR SPACE</p>
                            <h3>Wall Painting</h3>
                            <Link to="/login">
                                Explore More →
                            </Link>
                        </div>
                    </div>

                </div>
            </section>

            {/* About */}
            <section className="about-section" id="about">
                <div className="about-decoration">✦</div>

                <p>OUR CREATIVE PHILOSOPHY</p>

                <h2>
                    Bringing imagination
                    <br />
                    into <span>everyday life.</span>
                </h2>

                <p className="about-description">
                    Art Studio celebrates creativity through beautiful
                    paintings, handcrafted pottery and unique wall art.
                    Explore, discover and make art a part of your world.
                </p>

                <Link to="/register" className="about-button">
                    Create Your Account →
                </Link>
            </section>

            {/* Footer */}
            <footer className="home-footer">
                <Link to="/" className="home-logo">
                    Art<span>Studio.</span>
                </Link>

                <p>Made with creativity and love.</p>
                <p>© 2026 Art Studio. All rights reserved.</p>
            </footer>

        </div>
    );
}

export default Home;
