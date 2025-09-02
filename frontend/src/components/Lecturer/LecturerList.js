import React, { useEffect, useState } from "react";

import { getLecturers,deleteLecturer } from "../../api/lecturerService";
import { Link } from "react-router-dom";

function LecturersList() {
    
    const [pensyarah, setPensyarah] = useState([]);

    useEffect(() => {
        fetchPensyarah();
    }, []);

    const fetchPensyarah = async () => {
        const res = await getLecturers();
        console.log(res.data);
        setPensyarah(res.data);
        
    };

    const handleDelete = async (id) => {
            if (window.confirm("Are you sure you want to delete this student?")) {
                await deleteLecturer(id);
                setPensyarah(pensyarah.filter((pensyarah) => pensyarah.id !== id));
            }
        };


    return (
        <div>
            <h2>Lecturer List</h2>
            <div class="p-5 col-8">
                <table class="table">
            <thead>
                <tr>
                <th scope="col">#</th>
                <th scope="col">Name</th>
                <th scope="col">Email</th>
                <th scope="col">Phone</th>
                <th scope="col">Actions</th>
                </tr>
            </thead>
            <tbody>
               {pensyarah.map((pensyarah, index) => (
                   <tr key={pensyarah.id}>
                       <th scope="row">{index + 1}</th>
                       <td>{pensyarah.name}</td>
                       <td>{pensyarah.email}</td>
                       <td>{pensyarah.phone}</td>
                       <td>
                           <Link to={`/lecturers/${pensyarah.id}/edit`} className="btn btn-primary">Edit</Link>
                           <button className="btn btn-danger" onClick={() => handleDelete(pensyarah.id)} >Delete</button>
                       </td>
                   </tr>
               ))}
            </tbody>
            </table>
            </div>
            
        </div>
    );
}

export default LecturersList;