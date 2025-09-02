import axios from "axios";
import { createLecturer } from "../../api/lecturerService";
import { useNavigate } from "react-router-dom";

function LecturerCreate () {

        const navigate = useNavigate();
    

    const handleCreate = async(event) => {
        event.preventDefault();
        const name = event.target.name.value;
        const email = event.target.email.value;
        const phone = event.target.phone.value;

        try {
            await createLecturer({ name, email, phone });
            alert("Student created successfully!");
            navigate("/lecturer"); // redirect back to list
        } catch (error) {
            console.error("Error creating student:", error);
        }
    }

    return (
        <div>
            <h2>Lecturer Create</h2>
            <form onSubmit={handleCreate}>
                <input type="text" name="name" placeholder="Name" />
                <input type="email" name="email" placeholder="Email" />
                <input type="text" name="phone" placeholder="Phone" />
                <button type="submit">Create</button>
            </form>
        </div>
    );

}

export default LecturerCreate;
