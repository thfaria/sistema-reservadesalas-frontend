import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

export default function TrocarSenha() {
  const navigate = useNavigate();

  const [senhaAtual, setSenhaAtual] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  async function handleTrocarSenha(e) {
    e.preventDefault();
    setErro("");
    setSucesso("");

    if (!senhaAtual || !novaSenha) {
      setErro("Preencha todos os campos.");
      return;
    }

    try {
      // envia como query parameters, que é o que sua API espera
      await api.post("/auth/trocar_senha", null, {
        params: {
          senha_atual: senhaAtual,
          nova_senha: novaSenha,
        },
      });

      setSucesso("Senha alterada com sucesso!");
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      console.error(err);

      if (err.response?.data?.detail) {
        if (Array.isArray(err.response.data.detail)) {
          setErro(err.response.data.detail.map(d => d.msg).join(", "));
        } else if (typeof err.response.data.detail === "object") {
          setErro(JSON.stringify(err.response.data.detail));
        } else {
          setErro(err.response.data.detail);
        }
      } else {
        setErro("Erro ao alterar senha.");
      }
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Trocar Senha</h1>

      <p>
        <Link to="/">⬅ Voltar para o Dashboard</Link>
      </p>

      {erro && <p style={{ color: "red" }}>{erro}</p>}
      {sucesso && <p style={{ color: "green" }}>{sucesso}</p>}

      <form
        onSubmit={handleTrocarSenha}
        style={{
          marginTop: 20,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          width: "350px",
        }}
      >
        <label>
          Senha Atual:
          <input
            type="password"
            value={senhaAtual}
            onChange={(e) => setSenhaAtual(e.target.value)}
            required
          />
        </label>

        <label>
          Nova Senha:
          <input
            type="password"
            value={novaSenha}
            onChange={(e) => setNovaSenha(e.target.value)}
            required
          />
        </label>

        <button type="submit" style={{ padding: "8px 16px", cursor: "pointer" }}>
          Alterar Senha
        </button>
      </form>
    </div>
  );
}
