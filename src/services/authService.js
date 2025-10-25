import axios from "axios";
import Swal from "sweetalert2";

const APP_URL = "http://127.0.0.1:8000/api";

export const register = (data) => axios.post(`${APP_URL}/register`, data);
export const login = (data) => axios.post(`${APP_URL}/login`, data);

const user = JSON.parse(localStorage.getItem("user"));
const api = axios.create({
  baseURL: APP_URL,
  headers: {
    Authorization: user?.token ? `Bearer ${user.token}` : "",
    "Content-Type": "application/json",
  },
});

// ==== INTERCEPTOR UNTUK TOKEN EXPIRED ====
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      const message = error.response.data?.message;
      if (message === "Unauthenticated." || message === "Token has expired") {
        Swal.fire({
          icon: "warning",
          title: "Sesi Berakhir",
          text: "Silakan login kembali.",
          confirmButtonText: "Login Sekarang",
        }).then(() => {
          localStorage.removeItem("user");
          localStorage.removeItem("isAuthenticated");

          window.location.href = "/login";
        });
      }
    }
    return Promise.reject(error);
  }
);

export const profile = (data) => api.post("/profile", data);

export const getUsers = () => api.get("/user");
export const createUser = (data) => api.post("/user", data);
export const getUser = (id) => api.get(`/user/${id}`);
export const updateUser = (id, data) => api.put(`/user/${id}`, data);
export const deleteUser = (id) => api.delete(`/user/${id}`);

export const getKategoris = () => api.get("/kategori");
export const createKategori = (data) => api.post("/kategori", data);
export const getKategori = (id) => api.get(`/kategori/${id}`);
export const updateKategori = (id, data) => api.put(`/kategori/${id}`, data);
export const deleteKategori = (id) => api.delete(`/kategori/${id}`);

export const getProduks = () => api.get("/produk");
export const createProduk = (data) =>
  api.post("/produk", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
export const getProduk = (id) => api.get(`/produk/${id}`);
export const updateProduk = (id, data) =>
  api.post(`/produk/${id}?_method=PUT`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
export const deleteProduk = (id) => api.delete(`/produk/${id}`);

export const getTransaksis = () => api.get("/transaksi");
export const createTransaksi = (data) => api.post("/transaksi", data);

export const getAduans = () => api.get("/aduan");
export const getRt = () => api.get(`/rts`);
export const createAduan = (data) => api.post("/aduan", data);
