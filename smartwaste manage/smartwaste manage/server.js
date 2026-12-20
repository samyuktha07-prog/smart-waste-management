
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");

const app = express();

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/wasteDB")
.then(() => console.log("MongoDB Connected Successfully"))
.catch(err => console.log(err));

// User Schema
const User = mongoose.model("User", new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String
}));

// Waste Schema
const Waste = mongoose.model("Waste", new mongoose.Schema({
    name: String,
    category: String,
    quantity: String,
    location: String,
    status: { type: String, default: "Pending" }
}));

// Home Route
app.get("/", (req, res) => {
    res.send("Smart Waste Management Backend Running!");
});

// User Registration
app.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(400).json({ message: "Email already registered" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            name,
            email,
            password: hashedPassword
        });

        res.json({ message: "Registration Successful" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add Waste
app.post("/waste", async (req, res) => {
    try {
        const data = await Waste.create(req.body);
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get Waste
app.get("/waste", async (req, res) => {
    try {
        const data = await Waste.find();
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Update Waste
app.put("/waste/:id", async (req, res) => {
    try {
        const data = await Waste.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!data) return res.status(404).json({ message: "Waste not found" });
        res.json(data);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Delete Waste
app.delete("/waste/:id", async (req, res) => {
    try {
        const data = await Waste.findByIdAndDelete(req.params.id);
        if (!data) return res.status(404).json({ message: "Waste not found" });
        res.json({ message: "Waste Deleted Successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Start Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
