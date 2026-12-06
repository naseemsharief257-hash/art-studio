
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import API_URL from "../services/api";
import "./Login.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const registrationMessage = location.state?.message;

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Invalid email or password");
                return;
            }

            login(data.user, data.token);

            if (data.user.role === "admin") {
                navigate("/admin");
            } else {
                navigate("/customer");
            }

        } catch (error) {
            setMessage("Server connection failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <Link to="/" className="login-brand">
                <span className="brand-mark">A</span>
                <span>Art Studio</span>
            </Link>

            <div className="login-card">
                <div className="login-heading">
                    <span className="login-eyebrow">WELCOME BACK</span>
                    <h1>Login to your account</h1>
                    <p>Continue your journey into the world of art.</p>
                </div>

                {registrationMessage && (
                    <div className="login-success">
                        {registrationMessage}
                    </div>
                )}

                <form onSubmit={handleLogin}>
                    <label htmlFor="email">Email address</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label htmlFor="password">Password</label>

                    <div className="password-input-wrapper">
                        <input
                            id="password"
                            className="password-input"
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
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
                        {loading ? "Signing in..." : "Login"}
                    </button>
                </form>

                {message && (
                    <div className="login-error">
                        {message}
                    </div>
                )}

                <p className="login-register">
                    Don't have an account?
                    <Link to="/register"> Create account</Link>
                </p>

                <Link to="/" className="login-home">
                    ← Back to home
                </Link>
            </div>

            <p className="login-footer">
                © 2026 Art Studio. Made with creativity.
            </p>
        </div>
    );
}

export default Login;
