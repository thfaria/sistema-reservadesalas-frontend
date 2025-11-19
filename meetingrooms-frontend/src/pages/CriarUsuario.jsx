import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

export default function CriarUsuario() {
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  async function criarUsuario(e) {
    e.preventDefault();
    setErro("");
    setSucesso("");

    try {
      const payload = {
        nome: nome,
        email: email,
        senha: senha,
        ativo: true,
        admin: false,
      };

      await api.post("/auth/criar_conta", payload);

      setSucesso("Usuário criado com sucesso!");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      console.error(err);

      if (err.response?.data?.detail) {
        // Se for um array de erros do Pydantic
        if (Array.isArray(err.response.data.detail)) {
          setErro(err.response.data.detail.map(d => d.msg).join(", "));
        } else {
          setErro(err.response.data.detail);
        }
      } else {
        setErro("Erro ao criar usuário.");
      }
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Criar Nova Conta</h1>
      
      <p>
        <Link to="/login">⬅ Voltar</Link>
      </p>

      {erro && <p style={{ color: "red" }}>{erro}</p>}
      {sucesso && <p style={{ color: "green" }}>{sucesso}</p>}

      <form
        onSubmit={criarUsuario}
        style={{
          marginTop: 20,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          width: "350px",
        }}
      >
        <label>
          Nome:
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Senha:
          <input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />
        </label>

        <button type="submit" style={{ padding: "8px 16px", cursor: "pointer" }}>
          Criar Conta
        </button>
      </form>
    </div>
  );
}
