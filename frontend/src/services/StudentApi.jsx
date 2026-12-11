import axios from "axios";

export const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:3000/api/students";

const api = axios.create({
    baseURL: API_URL,
    withCredentials: true
});

// GET ALL STUDENTS
export const getStudents = async () => {
    const response = await api.get("/", {
        withCredentials: true
    });
    return response.data;
};

export const getAllStudents = getStudents;

// ADD STUDENT
export const addStudent = async (student) => {
    const response = await api.post("/", student, {
        withCredentials: true
    });
    return response.data;
};

// REGISTER STUDENT
export const registerStudent = async (student) => {
    const response = await api.post("/register", student, {
        withCredentials: true
    });
    return response.data;
};

// LOGIN STUDENT
export const loginStudent = async (data) => {
    const response = await api.post("/login", data, {
        withCredentials: true
    });
    return response.data;
};

export const logoutStudent = async () => {
    const response = await api.post("/logout");
    return response.data;
};

// GET PROFILE
export const getProfile = async () => {
    const response = await api.get("/me", {
        withCredentials: true
    });
    return response.data;
};

// UPDATE STUDENT
export const updateStudent = async (id, student) => {
    const response = await api.put(`/${id}`, student, {
        withCredentials: true
    });
    return response.data;
};

// DELETE STUDENT
export const deleteStudent = async (id) => {
    const response = await api.delete(`/${id}`, {
        withCredentials: true
    });
    return response.data;
};

export const createStudent = addStudent;
export const updateStudentById = updateStudent;
export const deleteStudentById = deleteStudent;

export const getCurrentUser = getProfile;

export const getDashboard = async () => {
    const response = await api.get("/dashboard");
    return response.data;
};

export const askAi = async (question) => {
    const response = await api.post("/ai", { question });
    return response.data;
};