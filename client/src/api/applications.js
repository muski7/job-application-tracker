import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/applications";

const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

export const fetchApplications = async ({ status = "All", search = "" } = {}) => {
  const params = {};
  if (status && status !== "All") params.status = status;
  if (search.trim()) params.search = search.trim();
  const { data } = await api.get("/", { params });
  return data.data;
};

export const fetchStats = async () => {
  const { data } = await api.get("/stats");
  return data.data;
};

export const createApplication = async (payload) => {
  const { data } = await api.post("/", payload);
  return data.data;
};

export const updateApplication = async (id, payload) => {
  const { data } = await api.put(`/${id}`, payload);
  return data.data;
};

export const deleteApplication = async (id) => {
  const { data } = await api.delete(`/${id}`);
  return data;
};