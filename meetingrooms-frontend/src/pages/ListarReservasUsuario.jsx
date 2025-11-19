import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";

export default function ListarReservasUsuarios() {
  const { usuarioId } = useParams();
  const [reservas, setReservas] = useState([]);
  const [erro, setErro] = useState("");
  const [modalVisivel, setModalVisivel] = useState(false);
  const [reservaSelecionada, setReservaSelecionada] = useState(null);

  // Nome do usuário obtido da reserva (todas têm o mesmo nome)
  const usuarioNome =
    reservas.length > 0 ? reservas[0].usuario_nome : "";

  useEffect(() => {
    async function carregarReservas() {
      try {
        const response = await api.get(
          `/meeting/listar_reservas_usuario/${usuarioId}`
        );
        setReservas(response.data);
      } catch (err) {
        console.error(err);
        setErro("Não foi possível carregar as reservas deste usuário.");
      }
    }

    carregarReservas();
  }, [usuarioId]);

  function formatarDataHora(dataIso) {
    console.log(dataIso)
    const data = new Date(dataIso);
    return data.toLocaleString("pt-BR", {
    //return data.toLocaleString("en-US", {
      dateStyle: "short",
      timeStyle: "short",
    });
  }

  function abrirModal(id) {
    setReservaSelecionada(id);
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

      setReservas((antigas) =>
        antigas.filter((r) => r.reuniao_id !== reservaSelecionada)
      );
    } catch (err) {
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
        Reservas do Usuário:{" "}
        <span style={{ color: "white" }}>{usuarioNome}</span>
      </h1>

      <p>
        <Link to="/usuarios">⬅ Voltar para lista de usuários</Link>
      </p>

      {erro && <p style={{ color: "red" }}>{erro}</p>}

      {reservas.length === 0 ? (
        <p>Este usuário não possui reservas.</p>
      ) : (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>ID</th>
              <th>Sala</th>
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
                <td>{reserva.sala_nome}</td>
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
                    style={{
                      color: "red",
                      fontWeight: "bold",
                      cursor: "pointer",
                    }}
                  >
                    Excluir
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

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
