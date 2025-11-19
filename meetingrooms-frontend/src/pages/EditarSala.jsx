import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../services/api";

export default function EditarSala() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [local, setLocal] = useState("");

  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    setErro("");
    setSucesso("");

    if (!nome.trim() || !local.trim()) {
      setErro("Preencha todos os campos antes de salvar.");
      return;
    }

    try {
      await api.post("/rooms/editar_sala", {
        sala_id: id,
        sala_schema: {
          nome,
          local,
        },
      });

      setSucesso("Sala editada com sucesso!");
      setTimeout(() => navigate("/salas"), 1000);

    } catch (err) {
      if (err.response?.status === 403) {
        setErro("Você não tem permissão para criar salas.");
      } else if (err.response?.status === 404) {
        setErro("Sala não encontrada!");
      } else {
        setErro("Erro ao criar sala.");
      }
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Editar Sala</h1>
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
