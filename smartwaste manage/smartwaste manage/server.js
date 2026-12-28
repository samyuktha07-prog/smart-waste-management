
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: [
        "http://localhost:3000",
        "https://smart-waste-management-y6u2.netlify.app"
    ]
}));
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected Successfully"))
    .catch(err => console.log("MongoDB Error:", err));

// User Schema
const User = mongoose.model("User", new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    }
}));

// Waste Schema
const Waste = mongoose.model("Waste", new mongoose.Schema({
    name: String,
    category: String,
    quantity: String,
    location: String,
    status: {
        type: String,
        default: "Pending"
    }
}));

// Home Route
app.get("/", (req, res) => {
    res.send("Smart Waste Management Backend Running!");
});

// Register User
app.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            name,
            email,
            password: hashedPassword
        });

        res.status(201).json({
            message: "Registration Successful"
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Login User
app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "User not found. Please register first."
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        res.json({
            message: "Login Successful!",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add Waste - POST
app.post("/waste", async (req, res) => {
    try {
        const data = await Waste.create(req.body);

        res.status(201).json({
            message: "Waste Added Successfully",
            data
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// View Waste - GET
app.get("/waste", async (req, res) => {
    try {
        const data = await Waste.find();
        res.json(data);

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Update Waste - PUT
app.put("/waste/:id", async (req, res) => {
    try {
        const data = await Waste.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!data) {
            return res.status(404).json({
                message: "Waste not found"
            });
        }

        res.json({
            message: "Waste Updated Successfully",
            data
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Delete Waste - DELETE
app.delete("/waste/:id", async (req, res) => {
    try {
        const data = await Waste.findByIdAndDelete(req.params.id);

        if (!data) {
            return res.status(404).json({
                message: "Waste not found"
            });
        }

        res.json({
            message: "Waste Deleted Successfully"
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
