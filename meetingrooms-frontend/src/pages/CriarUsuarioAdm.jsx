import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

export default function CriarUsuarioAdm() {
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [ativo, setAtivo] = useState(true); // checkbox
  const [admin, setAdmin] = useState(false); // checkbox

  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  async function criarUsuarioAdm(e) {
    e.preventDefault();
    setErro("");
    setSucesso("");

    try {
      const payload = {
        nome: nome,
        email: email,
        senha: senha,
        ativo: ativo,
        admin: admin,
      };

      await api.post("/auth/criar_conta_admin", payload);

      setSucesso("Usuário criado com sucesso!");
      setTimeout(() => navigate("/usuarios"), 1500); // redireciona para lista de usuários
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
      <h1>Criar Novo Usuário</h1>
      
      <p>
        <Link to="/usuarios">⬅ Voltar</Link>
      </p>

      {erro && <p style={{ color: "red" }}>{erro}</p>}
      {sucesso && <p style={{ color: "green" }}>{sucesso}</p>}

      <form
        onSubmit={criarUsuarioAdm}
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

        <label>
          <input
            type="checkbox"
            checked={ativo}
            onChange={(e) => setAtivo(e.target.checked)}
          />
          Ativo
        </label>

        <label>
          <input
            type="checkbox"
            checked={admin}
            onChange={(e) => setAdmin(e.target.checked)}
          />
          Administrador
        </label>

        <button type="submit" style={{ padding: "8px 16px", cursor: "pointer" }}>
          Criar Usuário
        </button>
      </form>
    </div>
  );
}
