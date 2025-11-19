import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";

export default function ListarReservasSala() {
  const { salaId } = useParams();
  const [reservas, setReservas] = useState([]);
  const [erro, setErro] = useState("");
  const [modalVisivel, setModalVisivel] = useState(false);
  const [reservaSelecionada, setReservaSelecionada] = useState(null);

  // Nome da sala (vem do próprio retorno das reservas)
  const salaNome =
    reservas.length > 0 && reservas[0].sala_nome
      ? reservas[0].sala_nome
      : "";

  // Carregar reservas da sala
  useEffect(() => {
    async function carregarReservas() {
      try {
        const response = await api.get(
          `/meeting/listar_reservas_sala/${salaId}`
        );
        setReservas(response.data);
      } catch (err) {
        console.error("ERRO AO LISTAR RESERVAS:", err);
        setErro("Não foi possível carregar as reservas desta sala.");
      }
    }

    carregarReservas();
  }, [salaId]);

  function formatarDataHora(dataIso) {
    const data = new Date(dataIso);
    return data.toLocaleString("pt-BR", {
      dateStyle: "short",
      timeStyle: "short",
    });
  }

  function abrirModal(idReserva) {
    setReservaSelecionada(idReserva);
    setModalVisivel(true);
  }

  function fecharModal() {
    setReservaSelecionada(null);
    setModalVisivel(false);
  }

  async function confirmarExclusao() {
    if (!reservaSelecionada) return;

    try {
      const response = await api.post(
        `/meeting/cancelar_reserva/${reservaSelecionada}`
      );

      alert(response.data.message);

      // remove corretamente usando reuniao_id
      setReservas((antigas) =>
        antigas.filter((r) => r.reuniao_id !== reservaSelecionada)
      );
    } catch (err) {
      console.log("ERRO AO CANCELAR:", err.response?.data);
      if (err.response?.data?.detail) {
        alert("Erro: " + err.response.data.detail);
      } else {
        alert("Erro ao cancelar a reserva.");
      }
    }

    fecharModal();
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>
        Reservas da Sala:{" "}
        <span style={{ color: "white", fontWeight: "bold" }}>
          {salaNome}
        </span>
      </h1>

      <p>
        <Link to="/salas">⬅ Voltar para lista de salas</Link>
      </p>

      {erro && <p style={{ color: "red" }}>{erro}</p>}

      {reservas.length === 0 ? (
        <p>Não há reuniões agendadas para esta sala.</p>
      ) : (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>ID</th>
              <th>Usuário</th>
              <th>Data e Hora</th>
              <th>Café</th>
              <th>Descrição</th>
              <th>Ação</th>
              <th>Ação</th>
            </tr>
          </thead>
          <tbody>
            {reservas.map((reserva) => (
              <tr key={reserva.reuniao_id}>
                <td>{reserva.reuniao_id}</td>
                <td>{reserva.usuario_nome || ""}</td>
                <td>{reserva.data_hora}</td>
                <td>{reserva.qntd_cafe}</td>
                <td>{reserva.descricao || "-"}</td>

                <td>
                  <Link
                    to={`/reservas/editar/${reserva.reuniao_id}`}
                    style={{ fontWeight: "bold" }}
                  >
                    Editar
                  </Link>
                </td>

                <td>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      abrirModal(reserva.reuniao_id);
                    }}
                    style={{ color: "red", fontWeight: "bold" }}
                  >
                    Excluir
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Modal de confirmação */}
      {modalVisivel && (
        <div
          onClick={fecharModal}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 999,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "black",
              padding: 30,
              borderRadius: 10,
              width: "350px",
              textAlign: "center",
              boxShadow: "0 0 10px rgba(0,0,0,0.2)",
            }}
          >
            <h3>Confirmar Exclusão</h3>
            <p>
              Tem certeza que deseja <strong>excluir esta reunião</strong>?  
              <br />
              Essa ação não pode ser desfeita.
            </p>

            <div
              style={{
                marginTop: 20,
                display: "flex",
                gap: 20,
                justifyContent: "center",
              }}
            >
              <button
                onClick={confirmarExclusao}
                style={{
                  background: "red",
                  color: "white",
                  padding: "8px 16px",
                  border: "none",
                  borderRadius: 5,
                  cursor: "pointer",
                }}
              >
                SIM
              </button>

              <button
                onClick={fecharModal}
                style={{
                  background: "gray",
                  color: "white",
                  padding: "8px 16px",
                  border: "none",
                  borderRadius: 5,
                  cursor: "pointer",
                }}
              >
                NÃO
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
