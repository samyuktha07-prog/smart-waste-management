
import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000"
});

// Register user
export const registerUser = (data) =>
    API.post("/register", data);

// Get waste records
export const getWaste = () =>
    API.get("/waste");

// Add waste
export const addWaste = (data) =>
    API.post("/waste", data);

// Update waste
export const updateWaste = (id, data) =>
    API.put(`/waste/${id}`, data);

// Delete waste
export const deleteWaste = (id) =>
    API.delete(`/waste/${id}`);
