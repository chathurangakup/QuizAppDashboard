import axios from "axios";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://192.168.1.118:4000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// api.interceptors.request.use(
//   async (config) => {
//     let token: string | undefined;

//     // 1. Check if we are on the Server
//     // if (typeof window === "undefined") {
//     const { cookies } = await import("next/headers");
//     try {
//       token = (await cookies()).get("access_token")?.value;
//     } catch (error) {
//       console.log("no token", error);
//     }
//     const cookieStore = await cookies();
//     console.log("Interceptor token:", token);

//     // }
//     // 2. Otherwise, we are on the Client (Browser)
//     // else {
//     //   token = Cookies.get("access_token");
//     // }

//     if (token) {
//       config.headers.Authorization = `Bearer ${token}`;
//     }

//     return config;
//   },
//   (error) => Promise.reject(error),
// );
// setAccessToken();

export default api;
