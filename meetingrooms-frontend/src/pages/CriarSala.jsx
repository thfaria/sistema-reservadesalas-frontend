import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

export default function CriarSala() {
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [local, setLocal] = useState("");

  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    setErro("");
    setSucesso("");

    // 🔎 valida se campos estão preenchidos
    if (!nome.trim() || !local.trim()) {
      setErro("Preencha todos os campos antes de salvar.");
      return;
    }

    try {
      await api.post("/rooms/criar_sala", {
        nome,
        local,
      });

      setSucesso("Sala criada com sucesso!");

      // Redireciona após 1 segundo
      setTimeout(() => navigate("/salas"), 1000);

    } catch (err) {
      if (err.response?.status === 403) {
        setErro("Você não tem permissão para criar salas.");
      } else if (err.response?.status === 400) {
        setErro("Já existe uma sala com este nome!");
      } else {
        setErro("Erro ao criar sala.");
      }
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Criar Sala</h1>
      <p>
        <Link to="/salas">⬅ Voltar para lista de salas</Link>
      </p>

      {erro && <p style={{ color: "red" }}>{erro}</p>}
      {sucesso && <p style={{ color: "green" }}>{sucesso}</p>}

      <form onSubmit={handleSubmit}>

        <label>Nome:</label><br />
        <input 
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <br /><br />

        <label>Local:</label><br />
        <input 
          type="text"
          value={local}
          onChange={(e) => setLocal(e.target.value)}
        />

        <br /><br />

        <div style={{ display: "flex", gap: "10px" }}>
          <button type="submit">Salvar</button>
        </div>

      </form>
    </div>
  );
}
