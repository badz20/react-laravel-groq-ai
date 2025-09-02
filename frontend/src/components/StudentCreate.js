import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../api/studentService";

function StudentCreate() {
    const navigate = useNavigate();

    const handleSubmit = async (event) => {
        event.preventDefault();
        const name = event.target.name.value;
        const email = event.target.email.value;
        const phone = event.target.phone.value;

        try {
            await axios.post(API_URL, {
                name, email, phone
            });
            alert("Student created successfully!");
            navigate("/"); // redirect back to list
        } catch (error) {
            console.error("Error creating student:", error);
        }
    };

    return (
        <div>
            <h2>Student Create</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" name="name" placeholder="Name" />
                <input type="email" name="email" placeholder="Email" />
                <input type="text" name="phone" placeholder="Phone" />
                <button type="submit">Create</button>
            </form>
        </div>
    );
}

export default StudentCreate;
