import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

API.interceptors.request.use((req) => {

  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;

});

// JOB APIs
export const getJobs = () => API.get("/jobs");

export const createJob = (data) => API.post("/jobs", data);

export const deleteJob = (id) => API.delete(`/jobs/${id}`);

export const updateJob = (id, data) => API.put(`/jobs/${id}`, data);

// AUTH APIs
export const loginUser = (data) => API.post("/auth/login", data);

export const registerUser = (data) => API.post("/auth/register", data);

export default API;