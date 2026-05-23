import Cookies from "universal-cookie";
import axios from "axios";

// const API_BASE_URL = "http://127.0.0.1:5000/api/";
const API_BASE_URL = "https://hayani-store-api.vercel.app/api/";

const COOKIE = new Cookies(),
  TOKEN = COOKIE.get("Bearer");

export const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
    Authorization: `Bearer ${TOKEN}`,
  },
});
