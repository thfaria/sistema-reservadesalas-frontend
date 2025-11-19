import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Link } from "react-router-dom"; // <--- importar Link

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await login(email, senha);
      window.location.href = "/";
    } catch (err) {
      if (err.response) {
        setErro(err.response.data.detail);
      } else {
        setErro("Erro ao conectar ao servidor.");
      }
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Login no Sistema</h1>

      {erro && <p style={{ color: "red" }}>{erro}</p>}

      <form onSubmit={handleSubmit}>
        <label>Email:</label><br />
        <input 
          type="text" 
          value={email}
          onChange={(e) => setEmail(e.target.value)} 
        />
        <br /><br />

        <label>Senha:</label><br />
        <input 
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)} 
        />
        <br /><br />

        <button type="submit">Entrar</button>
      </form>

      <p style={{ marginTop: "15px" }}>
        Não tem uma conta?{" "}
        <Link to="/criar_usuario">Criar conta</Link>
      </p>
    </div>
  );
}
