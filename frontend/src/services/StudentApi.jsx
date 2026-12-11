import axios from "axios";

const rawApiUrl = (import.meta.env.VITE_API_URL || "").trim().replace(/\/+$/, "");

export const API_URL = !rawApiUrl
  ? "/api/students"
  : rawApiUrl.endsWith("/api/students")
    ? rawApiUrl
    : `${rawApiUrl}/api/students`;

const TOKEN_STORAGE_KEY = "student_mgmt_token";

export const getAuthToken = () => {
  try {
    return window.sessionStorage.getItem(TOKEN_STORAGE_KEY) || "";
  } catch {
    return "";
  }
};

export const setAuthToken = (token) => {
  try {
    if (token) {
      window.sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      window.sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors in restricted contexts
  }
};

export const clearAuthToken = () => setAuthToken("");

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getStudents = async () => {
  const response = await api.get("/");
  return response.data;
};

export const getAllStudents = getStudents;

export const getStudentById = async (id) => {
  const response = await api.get(`/${id}`);
  return response.data;
};

export const addStudent = async (student) => {
  const response = await api.post("/", student);
  return response.data;
};

export const registerStudent = async (student) => {
  const response = await api.post("/register", student);
  return response.data;
};

export const loginStudent = async (data) => {
  const response = await api.post("/login", data);
  if (response.data?.token) {
    setAuthToken(response.data.token);
  }
  return response.data;
};

export const logoutStudent = async () => {
  try {
    const response = await api.post("/logout");
    return response.data;
  } finally {
    clearAuthToken();
  }
};

export const getProfile = async () => {
  const response = await api.get("/me");
  return response.data;
};

export const updateStudent = async (id, student) => {
  const response = await api.put(`/${id}`, student);
  return response.data;
};

export const deleteStudent = async (id) => {
  const response = await api.delete(`/${id}`);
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
