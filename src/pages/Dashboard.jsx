import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/api.js";

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            navigate("/login"); // redirect if not logged in
            return;
        }

        const fetchUser = async () => {
            try {
                const response = await api.get("/users/me");
                setUser(response.data);
            } catch (err) {
                localStorage.removeItem("token");
                navigate("/login");
            }
        };
        fetchUser();
    }, [navigate]);

    if (!user) return <p>Loading...</p>;

    return (
        <div>
            <h2>Welcome, {user.username}</h2>
            <button onClick={() => { localStorage.removeItem("token"); navigate("/login"); }}>Logout</button>
        </div>
    );
};

export default Dashboard;
