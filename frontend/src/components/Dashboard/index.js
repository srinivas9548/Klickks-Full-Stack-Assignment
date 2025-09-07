import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./index.css";

const Dashboard = () => {
    const [loading, setLoading] = useState(true);
    const [userEmail, setUserEmail] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const checkSession = async () => {
            try {
                const response = await axios.get(
                    "https://srinivas-klickks-backend-api.onrender.com/dashboard",
                    { withCredentials: true } // send cookies
                );

                if (response.data.message) {
                    const fullEmail = response.data.message.split(" ")[1]; // extract email from message
                    const username = fullEmail.split("@")[0];
                    setUserEmail(username);
                }
            } catch (err) {
                console.log("No active session:", err.message);
                navigate("/"); // redirect to login if session expired or invalid
            } finally {
                setLoading(false);
            }
        };

        checkSession();
    }, [navigate]);

    const onClickLogout = async () => {
        try {
            await axios.post(
                "https://srinivas-klickks-backend-api.onrender.com/logout",
                {},
                { withCredentials: true }
            );
            navigate("/");
        } catch (err) {
            console.error("Logout failed:", err);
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
        <div className="dashboard-page">
            <header className="dashboard-header">
                <h1 className="dashboard-title">Dashboard</h1>
                <button className="logout-button" onClick={onClickLogout}>
                    Logout
                </button>
            </header>

            <div className="dashboard-main">
                <p className="dashboard-welcome">
                    Welcome, <span className="user-email">{userEmail}</span>
                </p>
            </div>
        </div>
    );
};

export default Dashboard;
