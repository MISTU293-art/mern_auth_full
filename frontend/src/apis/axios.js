import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 6000,
  withCredentials: true, // needed if using HttpOnly cookies
  headers: {
    "Content-Type": "application/json",
  },
});
export default api;
