import axios from "axios";

export const API_URL = "http://127.0.0.1:8000/api/lecturers";

export const getLecturers = () => axios.get(API_URL);

export const createLecturer = (dataz) => axios.post(`${API_URL}/create`, dataz);

export const getPensyarah = (id) => axios.get(`${API_URL}/${id}/edit`);

export const updateLecturer = (id, dataz) => axios.put(`${API_URL}/${id}/update`, dataz);

export const deleteLecturer = (id) => axios.delete(`${API_URL}/${id}/delete`);
