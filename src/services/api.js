// import axios from "axios";

// const API = axios.create({
//   baseURL: "https://dummyjson.com",
//   headers: {
//     "Content-Type": "application/json"
//   }
// });

// API.interceptors.request.use((req) => {
//   if (
//     req.url.includes("/auth/login") ||
//     req.url.includes("/users/add")
//   ) {
//     return req;
//   }

//   const token = localStorage.getItem("token");
//   if (token) {
//     req.headers.Authorization = `Bearer ${token}`;
//   }
//   return req;
// });

// export default API;

import axios from "axios";

const API = axios.create({
  baseURL: "https://dummyjson.com",
  headers: {
    "Content-Type": "application/json"
  }
});

export default API;
