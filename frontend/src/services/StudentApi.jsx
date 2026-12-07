import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api/students";

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

export const getAllStudents = async () => {
  const response = await api.get("/");
  return response.data;
};

export const getStudentById = async (id) => {
  const response = await api.get(`/${id}`);
  return response.data;
};

export const createStudent = async (student) => {
  const response = await api.post("/", student);
  return response.data;
};

export const updateStudentById = async (id, student) => {
  const response = await api.put(`/${id}`, student);
  return response.data;
};

export const deleteStudentById = async (id) => {
  const response = await api.delete(`/${id}`);
  return response.data;
};

export const getStudents = getAllStudents;
export const addStudent = createStudent;
export const updateStudent = updateStudentById;
export const deleteStudent = deleteStudentById;

export const registerStudent = async (student) => {
  const payload =
    student instanceof FormData
      ? student
      : { ...student, age: Number(student.age) };
  const response = await api.post("/register", payload);
  return response.data;
};

export const loginStudent = async (student) => {
  const response = await api.post("/login", student);
  return response.data;
};