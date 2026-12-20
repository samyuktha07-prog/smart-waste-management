
import React, { useState, useEffect } from "react";
import "./App.css";
import { getWaste, addWaste, deleteWaste } from "./apiService";

function App() {

    const [waste, setWaste] = useState({
        name: "",
        category: "",
        quantity: "",
        location: ""
    });

    const [wasteList, setWasteList] = useState([]);

    const fetchWaste = async () => {
        try {
            const res = await getWaste();
            setWasteList(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        fetchWaste();
    }, []);

    const handleChange = (e) => {
        setWaste({
            ...waste,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await addWaste({
                ...waste,
                status: "Pending"
            });

            alert("Waste Added Successfully!");

            setWaste({
                name: "",
                category: "",
                quantity: "",
                location: ""
            });

            fetchWaste();

        } catch (error) {
            console.log(error.response?.data || error);
            alert("Waste Not Added!");
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteWaste(id);
            alert("Waste Deleted!");
            fetchWaste();
        } catch (error) {
            alert("Delete Failed!");
        }
    };

    return (
        <div className="container">

            <h1>Smart Waste Management</h1>

            <h2>Add Waste</h2>

            <form onSubmit={handleSubmit}>

                <input
                    name="name"
                    placeholder="Waste Name"
                    value={waste.name}
                    onChange={handleChange}
                    required
                />

                <select
                    name="category"
                    value={waste.category}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Category</option>
                    <option value="Plastic">Plastic</option>
                    <option value="Paper">Paper</option>
                    <option value="Organic">Organic</option>
                    <option value="Metal">Metal</option>
                    <option value="Electronic">Electronic</option>
                </select>

                <input
                    name="quantity"
                    placeholder="Quantity"
                    value={waste.quantity}
                    onChange={handleChange}
                    required
                />

                <input
                    name="location"
                    placeholder="Location"
                    value={waste.location}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Add Waste</button>

            </form>

            <h2>Waste Records</h2>

            {wasteList.map((item) => (
                <div className="waste-card" key={item._id}>
                    <h3>{item.name}</h3>
                    <p>Category: {item.category}</p>
                    <p>Quantity: {item.quantity}</p>
                    <p>Location: {item.location}</p>
                    <p>Status: {item.status}</p>

                    <button onClick={() => handleDelete(item._id)}>
                        Delete
                    </button>
                </div>
            ))}

        </div>
    );
}

export default App;
