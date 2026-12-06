
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import API_URL from "../services/api";
import "./Pottery.css";

function Pottery() {
    const location = useLocation();

    const [item, setItem] = useState("");
    const [glaze, setGlaze] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [neededBy, setNeededBy] = useState("");

    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [editingId, setEditingId] = useState(null);

    const items = [
        "Kulhad",
        "Surahi",
        "Matka",
        "Diya set",
        "Gamla"
    ];

    const glazes = [
        "Kumkum Red",
        "Haldi Yellow",
        "Mehendi Green",
        "Indigo Blue",
        "Sandalwood Beige",
        "Charcoal Black"
    ];

    // Scroll to the top whenever the Pottery page opens.
    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant"
        });
    }, [location.pathname]);

    const fetchRequests = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await fetch(`${API_URL}/pottery`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message);
                return;
            }

            setRequests(data);
        } catch (error) {
            setError("Failed to load pottery requests");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    const clearForm = () => {
        setEditingId(null);
        setItem("");
        setGlaze("");
        setQuantity(1);
        setNeededBy("");
    };

    const createOrUpdateRequest = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        try {
            const token = localStorage.getItem("token");

            const url = editingId
                ? `${API_URL}/pottery/${editingId}`
                : `${API_URL}/pottery`;

            const method = editingId ? "PUT" : "POST";

            const response = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    item,
                    glaze,
                    quantity: Number(quantity),
                    neededBy
                })
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message);
                return;
            }

            setMessage(
                editingId
                    ? "Pottery request updated successfully!"
                    : "Pottery request created successfully!"
            );

            clearForm();
            fetchRequests();

        } catch (error) {
            setError("Failed to save pottery request");
        }
    };

    const startEditing = (request) => {
        setEditingId(request._id);
        setItem(request.item);
        setGlaze(request.glaze);
        setQuantity(request.quantity);

        const date = new Date(request.neededBy)
            .toISOString()
            .split("T")[0];

        setNeededBy(date);

        document.getElementById("pottery-form")?.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    };

    const cancelRequest = async (id) => {
        setMessage("");
        setError("");

        try {
            const token = localStorage.getItem("token");

            const response = await fetch(
                `${API_URL}/pottery/${id}/cancel`,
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

            setMessage("Pottery request cancelled successfully!");
            fetchRequests();

        } catch (error) {
            setError("Failed to cancel pottery request");
        }
    };

    if (loading) {
        return (
            <div className="pottery-loading">
                Loading pottery requests...
            </div>
        );
    }

    return (
        <div className="pottery-page">

            <nav className="pottery-nav">
                <Link to="/" className="pottery-brand">
                    <span className="pottery-brand-icon">✦</span>
                    The Art Studio
                </Link>

                <div className="pottery-nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/customer">Dashboard</Link>
                    <Link to="/paintings">Paintings</Link>
                    <Link to="/wall-painting">Wall Art</Link>
                    <Link to="/pottery" className="active">Pottery</Link>
                </div>
            </nav>

            <header className="pottery-hero">
                <div className="pottery-hero-content">
                    <span className="pottery-eyebrow">
                        HANDCRAFTED WITH LOVE
                    </span>

                    <h1>
                        Made by Hand.<br />
                        Made for You.
                    </h1>

                    <p>
                        Create your own collection of beautiful handcrafted
                        pottery. Choose your favourite form, colour and quantity.
                    </p>

                    <a href="#pottery-form" className="pottery-hero-button">
                        Create Your Pottery
                    </a>
                </div>

                <div className="pottery-hero-art">
                    <div className="pottery-art-circle">
                        <span>✦</span>
                    </div>

                    <div className="pottery-art-caption">
                        <span>THE BEAUTY OF</span>
                        <strong>Handmade Art</strong>
                    </div>
                </div>
            </header>

            <main className="pottery-main">

                <section className="pottery-intro">
                    <span className="pottery-eyebrow">
                        YOUR CREATION
                    </span>

                    <h2>Design Your Own Pottery</h2>

                    <p>
                        Every piece tells a story. Choose the details and
                        let our artisans bring your idea to life.
                    </p>
                </section>

                {message && (
                    <div className="pottery-alert success">
                        {message}
                    </div>
                )}

                {error && (
                    <div className="pottery-alert error">
                        {error}
                    </div>
                )}

                <section
                    className="pottery-form-card"
                    id="pottery-form"
                >
                    <div className="pottery-form-heading">
                        <span className="pottery-eyebrow">
                            {editingId ? "MAKE CHANGES" : "START CREATING"}
                        </span>

                        <h2>
                            {editingId
                                ? "Edit Your Request"
                                : "Create a Pottery Request"}
                        </h2>

                        <p>
                            Select your pottery style and custom preferences below.
                        </p>
                    </div>

                    <form onSubmit={createOrUpdateRequest}>

                        <div className="pottery-form-grid">

                            <div className="pottery-field">
                                <label htmlFor="pottery-item">
                                    Pottery Item
                                </label>

                                <select
                                    id="pottery-item"
                                    value={item}
                                    onChange={(e) => setItem(e.target.value)}
                                    required
                                >
                                    <option value="" disabled>
                                        Select a pottery item
                                    </option>

                                    {items.map((itemName) => (
                                        <option
                                            key={itemName}
                                            value={itemName}
                                        >
                                            {itemName}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="pottery-field">
                                <label htmlFor="pottery-glaze">
                                    Glaze Colour
                                </label>

                                <select
                                    id="pottery-glaze"
                                    value={glaze}
                                    onChange={(e) => setGlaze(e.target.value)}
                                    required
                                >
                                    <option value="" disabled>
                                        Select a glaze colour
                                    </option>

                                    {glazes.map((glazeName) => (
                                        <option
                                            key={glazeName}
                                            value={glazeName}
                                        >
                                            {glazeName}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="pottery-field">
                                <label htmlFor="pottery-quantity">
                                    Quantity
                                </label>

                                <input
                                    id="pottery-quantity"
                                    type="number"
                                    min="1"
                                    max="12"
                                    value={quantity}
                                    onChange={(e) => setQuantity(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="pottery-field">
                                <label htmlFor="pottery-date">
                                    Needed By
                                </label>

                                <input
                                    id="pottery-date"
                                    type="date"
                                    value={neededBy}
                                    onChange={(e) => setNeededBy(e.target.value)}
                                    required
                                />
                            </div>

                        </div>

                        <div className="pottery-form-actions">
                            <button
                                type="submit"
                                className="pottery-submit"
                            >
                                {editingId
                                    ? "Update Request"
                                    : "Submit Request"}
                            </button>

                            {editingId && (
                                <button
                                    type="button"
                                    className="pottery-cancel-edit"
                                    onClick={clearForm}
                                >
                                    Cancel Edit
                                </button>
                            )}
                        </div>

                    </form>
                </section>

                <section className="pottery-requests">

                    <div className="pottery-requests-heading">
                        <div>
                            <span className="pottery-eyebrow">
                                YOUR COLLECTION
                            </span>

                            <h2>My Pottery Requests</h2>
                        </div>

                        <span className="pottery-count">
                            {requests.length}{" "}
                            {requests.length === 1 ? "Request" : "Requests"}
                        </span>
                    </div>

                    {requests.length === 0 ? (
                        <div className="pottery-empty">
                            <span>✧</span>

                            <h3>Your pottery story starts here</h3>

                            <p>
                                You haven't created any pottery requests yet.
                            </p>
                        </div>
                    ) : (
                        <div className="pottery-request-grid">

                            {requests.map((request) => (
                                <article
                                    className="pottery-request-card"
                                    key={request._id}
                                >
                                    <div className="pottery-request-top">
                                        <span className="pottery-item-icon">
                                            ✦
                                        </span>

                                        <span
                                            className={`pottery-status ${request.status}`}
                                        >
                                            {request.status}
                                        </span>
                                    </div>

                                    <h3>{request.item}</h3>

                                    <p className="pottery-glaze">
                                        {request.glaze}
                                    </p>

                                    <div className="pottery-request-details">
                                        <div>
                                            <span>Quantity</span>
                                            <strong>{request.quantity}</strong>
                                        </div>

                                        <div>
                                            <span>Needed By</span>
                                            <strong>
                                                {new Date(
                                                    request.neededBy
                                                ).toLocaleDateString()}
                                            </strong>
                                        </div>
                                    </div>

                                    {request.status === "requested" && (
                                        <div className="pottery-request-actions">

                                            <button
                                                className="pottery-edit-button"
                                                onClick={() =>
                                                    startEditing(request)
                                                }
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="pottery-cancel-button"
                                                onClick={() =>
                                                    cancelRequest(request._id)
                                                }
                                            >
                                                Cancel Request
                                            </button>

                                        </div>
                                    )}
                                </article>
                            ))}

                        </div>
                    )}

                </section>

            </main>

            <footer className="pottery-footer">
                <span>✦ The Art Studio</span>
                <p>Crafted with care. Inspired by tradition.</p>
            </footer>

        </div>
    );
}

export default Pottery;
