import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

export default function CriarReserva() {
  const navigate = useNavigate();

  const [salaId, setSalaId] = useState("");
  const [dataHora, setDataHora] = useState("");
  const [qntdCafe, setQntdCafe] = useState(0);
  const [descricao, setDescricao] = useState("");

  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  // Função para converter datetime-local para ISO completo
  function converterParaISO(dtLocal) {
    if (!dtLocal) return null;
    return dtLocal + ":00"; // adiciona segundos
  }

  async function criarReserva(e) {
    e.preventDefault();
    setErro("");
    setSucesso("");

    try {
      const payload = {
        reuniao_id: 0,
        sala_id: Number(salaId),
        sala_nome: "",
        usuario_id: 0,
        usuario_nome: "",
        data_hora: converterParaISO(dataHora),
        qntd_cafe: Number(qntdCafe),
        descricao: descricao || ""
      };

      console.log("Payload enviado para a API:", payload);

      const response = await api.post("/meeting/criar_reserva", payload);

      console.log("Resposta da API:", response.data);
      setSucesso("Reserva criada com sucesso!");
      setTimeout(() => navigate(-1), 1500);
    } catch (err) {
      console.error("ERRO FASTAPI:", err.response?.data);

      if (err.response?.data) {
        console.log("Detalhes do erro:", JSON.stringify(err.response.data, null, 2));

        if (Array.isArray(err.response.data.detail)) {
          setErro(err.response.data.detail.map(d => d.msg).join(", "));
        } else {
          setErro(err.response.data.detail || "Erro ao criar a reserva.");
        }
      } else {
        setErro("Erro ao criar a reserva.");
      }
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Criar Nova Reserva</h1>

      <p>
        <Link to={-1}>⬅ Voltar</Link>
      </p>

      {erro && <p style={{ color: "red" }}>{erro}</p>}
      {sucesso && <p style={{ color: "green" }}>{sucesso}</p>}

      <form
        onSubmit={criarReserva}
        style={{
          marginTop: 20,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          width: "350px",
        }}
      >
        <label>
          Sala ID:
          <input
            type="number"
            value={salaId}
            onChange={(e) => setSalaId(e.target.value)}
            required
          />
        </label>

        <label>
          Data e Hora:
          <input
            type="datetime-local"
            value={dataHora}
            onChange={(e) => setDataHora(e.target.value)}
            required
          />
        </label>

        <label>
          Quantidade de Café:
          <input
            type="number"
            value={qntdCafe}
            onChange={(e) => setQntdCafe(e.target.value)}
            required
          />
        </label>

        <label>
          Descrição:
          <textarea
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          />
        </label>

        <h3>Esta reserva será automaticamente atribuída a você.</h3>

        <button type="submit" style={{ padding: "8px 16px", cursor: "pointer" }}>
          Criar Reserva
        </button>
      </form>
    </div>
  );
}
