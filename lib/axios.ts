import axios from "axios";

let token:string|undefined|null = "";

if (typeof window !== "undefined") {
  token = localStorage.getItem("token");
}
const api = axios.create({
  baseURL: "http://localhost:3333", // Laravel API URL
  headers: {
    "Authorization":`Bearer ${token}`
  },
});

export default api;

