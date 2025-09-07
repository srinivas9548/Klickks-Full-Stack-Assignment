import { useEffect, useState } from "react";
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import "./index.css";

const LoginPage = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showSubmitError, setShowSubmitError] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const checkSession = async () => {
            try {
                const response = await axios.get(
                    "https://srinivas-klickks-backend-api.onrender.com/dashboard",
                    { withCredentials: true } // send cookies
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

    const onSubmitForm = async (event) => {
        event.preventDefault();
        setErrorMsg("");
        setShowSubmitError(false);

        try {
            await axios.post(
                "https://srinivas-klickks-backend-api.onrender.com/login",
                { email, password },
                { withCredentials: true }
            );

            // console.log("Login Success:", response.data);

            navigate("/dashboard");
        } catch (error) {
            setShowSubmitError(true);
            if (error.response?.data?.error_msg) {
                setErrorMsg(error.response.data.error_msg);
            } else {
                setErrorMsg("Something went wrong. Please try again.")
            }
        }
    };

    if (loading) {
        return (
            <div className="loader-container">
                <div className="loader"></div>
            </div>
        )
    }

    return (
        <div className="login-page-container">
            <div className="login-page-responsive">
                <h1 className="login-page-heading">Login Page</h1>
                <p className="login-page-suggestion">
                    You don't have an account? <Link to="/signup" className="text-link">sign up</Link>
                </p>
                <form className="form-container" onSubmit={onSubmitForm}>
                    <div className="label-input-container">
                        <label htmlFor="email" className="label-element">
                            EMAIL
                        </label>
                        <input
                            id="email"
                            type="email"
                            className="login-input-element"
                            placeholder="Enter Your Email"
                            onChange={(e) => setEmail(e.target.value)}
                            value={email}
                            required
                        />
                    </div>
                    <div className="label-input-container">
                        <label htmlFor="password" className="label-element">
                            PASSWORD
                        </label>
                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            className="login-input-element"
                            placeholder="Enter Your Password"
                            onChange={(e) => setPassword(e.target.value)}
                            value={password}
                            required
                        />
                    </div>
                    <div className="label-checkbox-container">
                        <input
                            type="checkbox"
                            id="showPassword"
                            className="checkbox-input"
                            onChange={() => setShowPassword(prev => !prev)}
                        />
                        <label htmlFor="showPassword" className="show-password-label">Show Password</label>
                    </div>
                    <button type="submit" className="login-button">
                        Login
                    </button>
                    {showSubmitError && <p className="error-message">*{errorMsg}</p>}
                </form>
            </div>
        </div>
    );
};

export default LoginPage;