import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPelajar, updateStudent } from "../api/studentService";

function StudentEdit() {
  const { id } = useParams(); // get ID from URL
  const navigate = useNavigate();
  const [student, setStudent] = useState({ name: "", email: "", phone: "" });

  useEffect(() => {
    fetchStudent();
  }, [id]);

  const fetchStudent = async () => {
    try {
      const response = await getPelajar(id); // call single student API
      console.log(response.data);
      setStudent(response.data);
      
    } catch (error) {
      console.error("Error fetching student:", error);
    }
  };
  

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value, });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateStudent(id, student);
    alert("Student updated!");
    navigate("/");
  };

  return (
    <div>
      <h2>Edit Student</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={student.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          value={student.email}
          onChange={handleChange}
        />
        <input
          type="text"
          name="phone"
          value={student.phone}
          onChange={handleChange}
        />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default StudentEdit;
