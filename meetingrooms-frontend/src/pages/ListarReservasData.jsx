import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

export default function ListarReservasData() {
  const [dataBusca, setDataBusca] = useState("");
  const [reservas, setReservas] = useState([]);
  const [erro, setErro] = useState("");
  const [modalVisivel, setModalVisivel] = useState(false);
  const [reservaSelecionada, setReservaSelecionada] = useState(null); // Agora armazena o reuniao_id

  function formatarDataHora(dataIso) {
    const data = new Date(dataIso);
    return data.toLocaleString("pt-BR", {
      dateStyle: "short",
      timeStyle: "short",
    });
  }

  async function buscarReservas(e) {
    e.preventDefault();
    setErro("");
    setReservas([]);

    if (!dataBusca) {
      setErro("Informe uma data para busca.");
      return;
    }

    try {
      // Passa a data no formato YYYY-MM-DD como query param
      const response = await api.get("/meeting/listar_reservas_data", {
        params: { data: dataBusca }
      });
      setReservas(response.data);
    } catch (err) {
      console.error(err);
      setErro("Não foi possível carregar as reservas para essa data.");
    }
  }

  // Recebe agora o reuniao_id
  function abrirModal(reuniaoId) {
    setReservaSelecionada(reuniaoId);
    setModalVisivel(true);
  }

  function fecharModal() {
    setReservaSelecionada(null);
    setModalVisivel(false);
  }

  async function confirmarExclusao() {
    // Usa reservaSelecionada que agora é o reuniao_id
    if (!reservaSelecionada) return;

    try {
      // O Endpoint espera o ID da reunião para cancelar
      const response = await api.post(
        `/meeting/cancelar_reserva/${reservaSelecionada}`
      );

      alert(response.data.message);
      // Filtra a lista removendo a reserva pelo reuniao_id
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

  // Condição para exibir a mensagem "Não há reservas"
  const exibirMensagemSemReservas = reservas.length === 0 && !erro && dataBusca;

  return (
    <div style={{ padding: 20 }}>
      <h1>Buscar Reservas por Data</h1>

      <p>
        <Link to="/">⬅ Voltar para o Dashboard</Link>
      </p>

      {/* Formulário de busca */}
      <form
        onSubmit={buscarReservas}
        style={{
          marginTop: 20,
          display: "flex",
          gap: 10,
          alignItems: "center"
        }}
      >
        <label>
          Data:
          <input
            type="date"
            value={dataBusca}
            onChange={(e) => setDataBusca(e.target.value)}
            required
            style={{ marginLeft: 5 }}
          />
        </label>
        <button type="submit" style={{ padding: "6px 12px", cursor: "pointer" }}>
          Buscar
        </button>
      </form>

      {erro && <p style={{ color: "red" }}>{erro}</p>}

      {/* Mensagem para consulta vazia */}
      {exibirMensagemSemReservas && (
        <p style={{ color: "white", marginTop: 20 }}>
          Não há reservas para essa data.
        </p>
      )}

      {/* Lista de reservas */}
      {reservas.length > 0 && (
        <table border="1" cellPadding="8" style={{ marginTop: 20 }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Usuário</th>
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
                {/* ID da reserva (reuniao_id) */}
                <td>{reserva.reuniao_id}</td>
                {/* Nome do usuário */}
                <td>{reserva.usuario_nome}</td>
                {/* Nome da sala */}
                <td>{reserva.sala_nome}</td>
                <td>{reserva.data_hora}</td>
                <td>{reserva.qntd_cafe}</td>
                <td>{reserva.descricao || "-"}</td>
                <td>
                  {/* Link de edição usando reuniao_id */}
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
                      // Abre o modal passando o reuniao_id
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

      {/* Modal de confirmação (sem alteração lógica, mas opera com reuniao_id) */}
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
            zIndex: 999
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
              boxShadow: "0 0 10px rgba(0,0,0,0.2)"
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
                justifyContent: "center"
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
                  cursor: "pointer"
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
                  cursor: "pointer"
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