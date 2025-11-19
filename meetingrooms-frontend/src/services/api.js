import axios from "axios";

// ------------------------------
// 🔧 BASE URL via variável de ambiente
// ------------------------------
// Para React + Vite, use VITE_API_BASE_URL
// .env.development → VITE_API_BASE_URL=http://127.0.0.1:8000
// .env.production  → VITE_API_BASE_URL=https://meuservidor.com
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000",
});

// ------------------------------
// 🔐 INTERCEPTOR DE REQUEST
// Adiciona o token automaticamente
// ------------------------------
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// ------------------------------
// 🚨 INTERCEPTOR DE RESPONSE
// Se der 401 → token inválido/expirado
// Redireciona para o login
// ------------------------------
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      console.warn("Token expirado ou inválido. Redirecionando para login...");

      // Remove token antigo
      localStorage.removeItem("token");

      // Redireciona para a página de login
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default api;
