import axios from "axios";
import React, { useEffect, useState } from "react";

import { getPensyarah,updateLecturer } from "../../api/lecturerService";
import { useParams,useNavigate } from "react-router-dom";


function LecturerEdit() {

        const navigate = useNavigate();
    
const { id } = useParams();

  const [lecturer, setLecturer] = useState({ name: "", email: "", phone: "" });


    useEffect(() => {
        fetchLecturer();
      }, [id]);
    
      const fetchLecturer = async () => {
        try {
          const res = await getPensyarah(id); // call single student API
          console.log(res);
           setLecturer(res.data);
          
        } catch (error) {
          console.error("Error fetching student:", error);
        }
      };

      const handleChange = (e) => {
          setLecturer({ ...lecturer, [e.target.name]: e.target.value, });
        };
      
        const handleUpdate = async (e) => {
          e.preventDefault();
          await updateLecturer(id, lecturer);
          alert("lecturer updated!");
          navigate("/lecturer");
        };

    return (
       <div>
      <h2>Edit Lecturer</h2>
      <form onSubmit={handleUpdate}>
        <input
          type="text"
          name="name"
          value={lecturer.name}
          onChange={handleChange}
        />
        <input
          type="email"
          name="email"
          value={lecturer.email}
          onChange={handleChange}
        />
        <input
          type="text"
          name="phone"
          value={lecturer.phone}
          onChange={handleChange}
        />
        <button type="submit">Update</button>
      </form>
    </div>
    );

}

export default LecturerEdit;
