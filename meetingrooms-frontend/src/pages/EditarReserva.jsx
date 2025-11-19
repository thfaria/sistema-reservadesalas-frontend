import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../services/api";

export default function EditarReserva() {
  const { reservaId } = useParams();
  const navigate = useNavigate();

  const [salaId, setSalaId] = useState("");
  const [salaNome, setSalaNome] = useState("");

  const [usuarioId, setUsuarioId] = useState("");
  const [usuarioNome, setUsuarioNome] = useState("");

  const [dataHora, setDataHora] = useState("");
  const [qntdCafe, setQntdCafe] = useState(0);
  const [descricao, setDescricao] = useState("");

  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");


  function converterISOParaLocal(isoString) {
    console.log(isoString);

    if (!isoString) return "";

    const day = isoString.substring(0,2);    
    const month = isoString.substring(3,5);
    const year = isoString.substring(6,10);
    const hour = isoString.substring(11,13);
    const min = isoString.substring(14,16);

    return `${year}-${month}-${day}T${hour}:${min}`;
  }

  useEffect(() => {
    async function carregarReserva() {
      try {
        const response = await api.get(`/meeting/listar_reserva/${reservaId}`);
        const r = response.data;

        setSalaId(r.sala_id);
        setSalaNome(r.sala_nome || "");

        setUsuarioId(r.usuario_id);
        setUsuarioNome(r.usuario_nome || "");

        setDataHora(converterISOParaLocal(r.data_hora));
        setQntdCafe(r.qntd_cafe);
        setDescricao(r.descricao || "");
      } catch (err) {
        console.error(err);
        setErro("Não foi possível carregar a reserva.");
      }
    }

    carregarReserva();
  }, [reservaId]);

  async function salvar(e) {
    e.preventDefault();
    setErro("");
    setSucesso("");

    try {
      const dataISO = dataHora + ":00";

      const payload = {
        reuniao_id: Number(reservaId),
        sala_id: Number(salaId),
        sala_nome: salaNome,
        usuario_id: Number(usuarioId),
        usuario_nome: usuarioNome,
        data_hora: dataISO,
        qntd_cafe: Number(qntdCafe),
        descricao: descricao || ""
      };

      await api.post(
        "/meeting/editar_reserva",
        payload,                 
        { params: { reserva_id: Number(reservaId) } }
      );

      setSucesso("Reserva atualizada com sucesso!");
      setTimeout(() => navigate(-1), 1500);

    } catch (err) {
      console.error(err);
      console.log("ERRO FASTAPI:", err.response?.data);
      console.log("ERRO FASTAPI DETALHADO:", JSON.stringify(err.response?.data, null, 2));

      if (Array.isArray(err.response?.data?.detail)) {
        setErro(err.response.data.detail[0].msg);
      } else {
        setErro(err.response?.data?.detail || "Erro ao salvar as alterações.");
      }
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Editar Reserva #{reservaId}</h1>

      <p>
        <Link to={-1}>⬅ Voltar</Link>
      </p>

      {erro && <p style={{ color: "red" }}>{erro}</p>}
      {sucesso && <p style={{ color: "green" }}>{sucesso}</p>}

      <form
        onSubmit={salvar}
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
          Nome da Sala:
          <input
            type="text"
            value={salaNome}
            onChange={(e) => setSalaNome(e.target.value)}
            required
          />
        </label>

        <label>
          Usuário ID (não editável):
          <input type="number" value={usuarioId} disabled readOnly />
        </label>

        <label>
          Nome do Usuário:
          <input type="text" value={usuarioNome} disabled readOnly />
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

        <button type="submit" style={{ padding: "8px 16px", cursor: "pointer" }}>
          Salvar Alterações
        </button>
      </form>
    </div>
  );
}
