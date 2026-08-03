import axios from "axios";

const api = axios.create({
 baseURL: "https://medivision-ai-0gyd.onrender.com",
});

export default api;