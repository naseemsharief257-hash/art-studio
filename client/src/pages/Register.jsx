
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_URL from "../services/api";
import "./Register.css";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/auth/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ name, email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Registration failed");
                return;
            }

            navigate("/login", {
                state: {
                    message: "Registration successful! Please login now."
                }
            });

        } catch (error) {
            setMessage("Server connection failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-page">
            <Link to="/" className="register-brand">
                <span className="register-brand-mark">A</span>
                <span>Art Studio</span>
            </Link>

            <div className="register-card">
                <div className="register-heading">
                    <span className="register-eyebrow">
                        JOIN OUR CREATIVE WORLD
                    </span>
                    <h1>Create your account</h1>
                    <p>
                        Discover beautiful art and bring creativity into your life.
                    </p>
                </div>

                <form onSubmit={handleRegister}>
                    <label htmlFor="register-name">Full name</label>
                    <input
                        id="register-name"
                        type="text"
                        placeholder="Enter your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <label htmlFor="register-email">Email address</label>
                    <input
                        id="register-email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label htmlFor="register-password">Password</label>

                    <div className="password-input-wrapper">
                        <input
                            id="register-password"
                            className="password-input"
                            type={showPassword ? "text" : "password"}
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            aria-pressed={showPassword}
                        >
                            {showPassword ? (
                                <svg viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" strokeWidth="1.8"
                                    strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M3 3l18 18" />
                                    <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                                    <path d="M9.9 5.2A10.8 10.8 0 0112 5c5 0 8.5 4.5 9.5 7a11 11 0 01-3 4.2" />
                                    <path d="M6.2 6.2A12 12 0 002.5 12c1 2.5 4.5 7 9.5 7 1.2 0 2.3-.2 3.3-.6" />
                                </svg>
                            ) : (
                                <svg viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" strokeWidth="1.8"
                                    strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z" />
                                    <circle cx="12" cy="12" r="3" />
                                </svg>
                            )}
                        </button>
                    </div>

                    <button type="submit" disabled={loading}>
                        {loading ? "Creating account..." : "Create Account"}
                    </button>
                </form>

                {message && (
                    <div className="register-error">
                        {message}
                    </div>
                )}

                <p className="register-login">
                    Already have an account?
                    <Link to="/login"> Login</Link>
                </p>

                <Link to="/" className="register-home">
                    ← Back to home
                </Link>
            </div>

            <p className="register-footer">
                © 2026 Art Studio. Made with creativity.
            </p>
        </div>
    );
}

export default Register;
