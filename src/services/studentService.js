import axios from "axios";

const API_URL = "http://localhost:5000/student";

// API 1: Add Student
export const addStudent = async (studentData) => {
    const response = await axios.post(`${API_URL}/add`, studentData);
    return response.data;
};

// API 2: View Students
export const getStudents = async () => {
    const response = await axios.get(`${API_URL}/view`);
    return response.data;
};