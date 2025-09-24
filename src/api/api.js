import axios from "axios";

export const api = axios.create({
    baseURL: "http://localhost:5059/api", // Spring Boot base URL
});

// Attach JWT token automatically for each request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});
