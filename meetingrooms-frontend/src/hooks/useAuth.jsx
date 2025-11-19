import { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  async function login(email, senha) {
    //console.log("Fazendo login via:", api.defaults.baseURL + "/auth/login");//************************************************************************************************************* */
    const response = await api.post("/auth/login", {
        email: email,
        senha: senha
    });

    const token = response.data.access_token;

    localStorage.setItem("token", token);
    setUser({ email });

    return true;
    }


  function logout() {
    localStorage.removeItem("token");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}