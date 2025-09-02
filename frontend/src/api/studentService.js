import axios from "axios";

export const API_URL = "http://127.0.0.1:8000/api/students";

export const getStudents = () => axios.get(API_URL);

export const createStudent = (studentData) => axios.post(API_URL, studentData);

export const getPelajar = (id) => axios.get(`${API_URL}/${id}`);

export const updateStudent = (id, data) => axios.put(`${API_URL}/${id}/edit`, data);

export const deleteStudent = (id) => axios.delete(`${API_URL}/${id}`);
