import { create } from "zustand";
import { api, setAuth } from "../lib/api";

export const useAuth = create((set) => ({
  token: localStorage.getItem("token") || null,
  user: JSON.parse(localStorage.getItem("user")) || null,
  async signup(name, email) {
    try {
      const response = await api.post("/auth/signup", { name, email });
      console.log("Signup API Response:", response.data);
      return response.data;
    } catch (err) {
      console.error("Signup API Error:", err.response?.data || err.message);
      throw err;
    }
  },
  async verify(email, code) {
    try {
      const response = await api.post("/auth/verify", { email, code });
      console.log("Verify API Response:", response.data);
      return response.data;
    } catch (err) {
      console.error("Verify API Error:", err.response?.data || err.message);
      throw err;
    }
  },
  async setPassword(email, password) {
    try {
      const { data } = await api.post("/auth/set-password", {
        email,
        password,
      });
      console.log("Set Password API Response:", data);
      setAuth(data.token);
      localStorage.setItem("token", data.token);
      localStorage.setItem(
        "user",
        JSON.stringify({ name: data.name, role: data.role })
      );
      set({ token: data.token, user: { name: data.name, role: data.role } });
      return data;
    } catch (err) {
      console.error(
        "Set Password API Error:",
        err.response?.data || err.message
      );
      throw err;
    }
  },
  async login(email, password) {
    try {
      const { data } = await api.post("/auth/login", { email, password });
      console.log("Login API Response:", data);
      setAuth(data.token);
      localStorage.setItem("token", data.token);
      localStorage.setItem(
        "user",
        JSON.stringify({ name: data.name, role: data.role })
      );
      set({ token: data.token, user: { name: data.name, role: data.role } });
      return data;
    } catch (err) {
      console.error("Login API Error:", err.response?.data || err.message);
      throw err;
    }
  },
  logout() {
    console.log("Logout: Clearing token and user");
    setAuth(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    set({ token: null, user: null });
  },
}));
