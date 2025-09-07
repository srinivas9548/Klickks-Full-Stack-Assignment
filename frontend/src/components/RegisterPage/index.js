import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import './index.css';

const RegisterPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [showSubmitError, setShowSubmitError] = useState(false);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const checkSession = async () => {
            try {
                const response = await axios.get(
                    "https://srinivas-klickks-backend-api.onrender.com/dashboard",
                    { withCredentials: true }
                );
                if (response.data.message) {
                    navigate("/dashboard");
                }
            } catch (err) {
                console.log("No active session:", err.message);
            } finally {
                setLoading(false);
            }
        };

        checkSession();
    }, [navigate]);

    const onSignupForm = async (e) => {
        e.preventDefault();
        setErrorMsg('');
        setShowSubmitError(false);

        if (password !== confirmPassword) {
            setErrorMsg("Passwords do not match");
            setShowSubmitError(true);
            return;
        }

        try {
            await axios.post(
                "https://srinivas-klickks-backend-api.onrender.com/users",
                { email, password },
                { withCredentials: true }
            );

            // console.log("Signup Success:", response.data);

            navigate("/");

        } catch (error) {
            setShowSubmitError(true);
            // console.error("Signup Error:", error.message);
            if (error.response?.data?.error_msg) {
                setErrorMsg(error.response.data.error_msg || "Registration failed");
            } else {
                setErrorMsg("Something went wrong. Please try again.");
            }
        }
    };

    if (loading) {
        return (
            <div className="loader-container">
                <div className="loader"></div>
            </div>
        );
    }

    return (
        <div className="signup-page-container">
            <div className="signup-page-card">
                <h2 className="signup-page-heading">Create Account</h2>
                <p className="signup-page-suggestion">
                    Already have an account? <Link to="/" className="text-link">Login</Link>
                </p>
                <form className="form-container" onSubmit={onSignupForm}>
                    <div className="label-input-container">
                        <label className="label-element">Email</label>
                        <input
                            type="email"
                            className="input-element"
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter email"
                            value={email}
                            required
                        />
                    </div>

                    <div className="label-input-container">
                        <label className="label-element">Password</label>
                        <input
                            type="password"
                            className="input-element"
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password"
                            value={password}
                            required
                        />
                    </div>

                    <div className="label-input-container">
                        <label className="label-element">Confirm Password</label>
                        <input
                            type="password"
                            className="input-element"
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Re-Enter password"
                            value={confirmPassword}
                            required
                        />
                    </div>

                    <button type="submit" className="signup-button">Sign Up</button>
                    {showSubmitError && <p className="error-message">{errorMsg}</p>}
                </form>
            </div>
        </div>
    );
};

export default RegisterPage;