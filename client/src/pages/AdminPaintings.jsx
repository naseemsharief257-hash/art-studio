
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import API_URL from "../services/api";
import "./AdminPaintings.css";

function AdminPaintings() {
    const location = useLocation();

    const [paintings, setPaintings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [title, setTitle] = useState("");
    const [artist, setArtist] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [imageUrl, setImageUrl] = useState("");

    const [editingId, setEditingId] = useState(null);

    const token = localStorage.getItem("token");

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    const fetchPaintings = async () => {
        try {
            const response = await fetch(
                `${API_URL}/paintings/admin`,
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

            setPaintings(data);
        } catch (error) {
            setError("Failed to load paintings");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPaintings();
    }, []);

    const clearForm = () => {
        setTitle("");
        setArtist("");
        setDescription("");
        setPrice("");
        setImageUrl("");
        setEditingId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        try {
            const url = editingId
                ? `${API_URL}/paintings/${editingId}`
                : `${API_URL}/paintings`;

            const method = editingId ? "PUT" : "POST";

            const response = await fetch(url, {
                method: method,
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    title,
                    artist,
                    description,
                    price: Number(price),
                    imageUrl
                })
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message);
                return;
            }

            setMessage(
                editingId
                    ? "Painting updated successfully!"
                    : "Painting added successfully!"
            );

            clearForm();
            fetchPaintings();
        } catch (error) {
            setError("Failed to save painting");
        }
    };

    const startEditing = (painting) => {
        setEditingId(painting._id);
        setTitle(painting.title);
        setArtist(painting.artist);
        setDescription(painting.description);
        setPrice(painting.price);
        setImageUrl(painting.imageUrl);

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    if (loading) {
        return (
            <div className="admin-paintings-loading">
                Loading paintings...
            </div>
        );
    }

    return (
        <div className="admin-paintings-page">
            <nav className="admin-paintings-navbar">
                <Link to="/" className="admin-paintings-brand">
                    Art Studio
                </Link>

                <div className="admin-paintings-nav-links">
                    <Link to="/admin">Dashboard</Link>
                    <Link to="/admin/paintings" className="active">
                        Manage Paintings
                    </Link>
                </div>
            </nav>

            <header className="admin-paintings-header">
                <p>ART STUDIO ADMINISTRATION</p>
                <h1>Manage Paintings</h1>
                <span>Add new artwork or update your collection.</span>
            </header>

            <main className="admin-paintings-content">
                {message && (
                    <div className="admin-paintings-message success">
                        {message}
                    </div>
                )}

                {error && (
                    <div className="admin-paintings-message error">
                        {error}
                    </div>
                )}

                <section className="admin-paintings-form-section">
                    <h2>
                        {editingId ? "Edit Painting" : "Add New Painting"}
                    </h2>

                    <p className="admin-paintings-subtitle">
                        Enter the artwork details below.
                    </p>

                    <form
                        className="admin-paintings-form"
                        onSubmit={handleSubmit}
                    >
                        <label>Painting Title</label>
                        <input
                            type="text"
                            placeholder="Enter painting title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />

                        <label>Artist Name</label>
                        <input
                            type="text"
                            placeholder="Enter artist name"
                            value={artist}
                            onChange={(e) => setArtist(e.target.value)}
                            required
                        />

                        <label>Description</label>
                        <textarea
                            placeholder="Describe the artwork"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                            rows="4"
                        />

                        <label>Price (₹)</label>
                        <input
                            type="number"
                            placeholder="Enter price"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            required
                            min="0"
                        />

                        <label>Image URL</label>
                        <input
                            type="text"
                            placeholder="Paste painting image URL"
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            required
                        />

                        <div className="admin-paintings-form-actions">
                            <button type="submit" className="admin-paintings-button">
                                {editingId ? "Update Painting" : "Add Painting"}
                            </button>

                            {editingId && (
                                <button
                                    type="button"
                                    className="admin-paintings-button secondary"
                                    onClick={clearForm}
                                >
                                    Cancel Edit
                                </button>
                            )}
                        </div>
                    </form>
                </section>

                <section className="admin-paintings-list-section">
                    <div className="admin-paintings-list-heading">
                        <div>
                            <p>YOUR COLLECTION</p>
                            <h2>All Paintings</h2>
                        </div>
                        <span>{paintings.length} paintings</span>
                    </div>

                    {paintings.length === 0 ? (
                        <div className="admin-paintings-empty">
                            No paintings found. Add your first painting above.
                        </div>
                    ) : (
                        <div className="admin-paintings-grid">
                            {paintings.map((painting) => (
                                <article
                                    className="admin-painting-card"
                                    key={painting._id}
                                >
                                    {painting.imageUrl && (
                                        <img
                                            src={painting.imageUrl}
                                            alt={painting.title}
                                        />
                                    )}

                                    <div className="admin-painting-card-content">
                                        <span className="admin-painting-status">
                                            {painting.available
                                                ? "Available"
                                                : "Sold"}
                                        </span>

                                        <h3>{painting.title}</h3>
                                        <p>By {painting.artist}</p>

                                        <strong>₹{painting.price}</strong>

                                        <button
                                            type="button"
                                            className="admin-paintings-button"
                                            onClick={() =>
                                                startEditing(painting)
                                            }
                                        >
                                            Edit Painting
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
}

export default AdminPaintings;
