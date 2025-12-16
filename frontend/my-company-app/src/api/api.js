import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
});

export const getCompanies = () => API.get("companies/");
export const createCompany = (data) => API.post("companies/", data);
export const updateCompany = (id, data) => API.put(`companies/${id}/`, data);
export const deleteCompany = (id) => API.delete(`companies/${id}/`);
export const getCompany = (id) => API.get(`companies/${id}/`);
