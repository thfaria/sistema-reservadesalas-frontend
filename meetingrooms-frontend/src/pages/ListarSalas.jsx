import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function ListarSalas() {
  const [salas, setSalas] = useState([]);
  const [erro, setErro] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    async function carregarSalas() {
      try {
        const response = await api.get("/rooms/listar_salas");
        setSalas(response.data);
      } catch (err) {
        setErro("Não foi possível carregar as salas.");
        console.error(err);
      }
    }

    carregarSalas();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Lista de Salas</h1>

      <p>
        <Link to="/">⬅ Voltar para o início</Link>
      </p>

      {erro && <p style={{ color: "red" }}>{erro}</p>}

      <table border="1" cellPadding="8" style={{ marginTop: 20 }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome da Sala</th>
            <th>Local</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {salas.map((sala) => (
            <tr key={sala.id}>
              <td>{sala.id}</td>
              <td>
                <Link to={`/reservas_sala/${sala.id}`}>
                   {sala.nome}
                </Link>
              </td>
              <td>{sala.local}</td>
              <td>
                <Link to={`/salas/${sala.id}/editar`}>
                  Editar
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ display: "flex", gap: "10px", marginTop: 20 }}>
        <button type="button" onClick={() => navigate("/salas/criar")}>
          Criar Nova Sala
        </button>
      </div>
    </div>
  );
}
