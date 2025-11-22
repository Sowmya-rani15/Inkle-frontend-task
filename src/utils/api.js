import axios from "axios";

const api = axios.create({
  baseURL: "https://685013d7e7c42cfd17974a33.mockapi.io",
  headers: {
    "Content-Type": "application/json",
  },
});

// ---------------------- Optional Logging ----------------------
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error);
    return Promise.reject(error);
  }
);

export default api;
