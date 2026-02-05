import axios from "axios";

const apiurl=axios.create({
    baseURL:"http://localhost:3000"
})


apiurl.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // get JWT

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    console.error("Request error:", error);
    return Promise.reject(error);
  }
);
export default apiurl;
