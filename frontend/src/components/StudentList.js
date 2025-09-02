import React, { useEffect, useState } from "react";

import { getStudents } from "../api/studentService";
import { Link } from "react-router-dom";
import { deleteStudent } from "../api/studentService";


function StudentList() {
    
    const [students, setStudents] = useState([]);

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        const respond = await getStudents();
        console.log(respond.data);
        setStudents(respond.data);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this student?")) {
            await deleteStudent(id);
            setStudents(students.filter((student) => student.id !== id));
        }
    };

    return (
        
<div>
            <h2>Student List</h2>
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
               {students.map((student, index) => (
                   <tr key={student.id}>
                       <th scope="row">{index + 1}</th>
                       <td>{student.name}</td>
                       <td>{student.email}</td>
                       <td>{student.phone}</td>
                       <td>
                           <Link to={`/students/edit/${student.id}`} className="btn btn-primary">Edit</Link>
                           <button className="btn btn-danger" onClick={() => handleDelete(student.id)}>Delete</button>
                       </td>
                   </tr>
               ))}
            </tbody>
            </table>
            </div>
            
        </div>

   
        
    );
}

export default StudentList;