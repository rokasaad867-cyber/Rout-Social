import axios from "axios";
export { errorMessage } from "./errors";
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://route-posts.routemisr.com",
});
// Protected Route API requests require a Bearer token.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("social_connect_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
export const payload = (response) => response.data?.data ?? {};
