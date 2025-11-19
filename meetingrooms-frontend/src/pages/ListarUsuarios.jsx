import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

export default function ListarUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [erro, setErro] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    async function carregarUsuarios() {
      try {
        // Chamada POST para listar contas
        const response = await api.post("/auth/listar_contas");
        setUsuarios(response.data);
      } catch (err) {
        console.error(err);
        setErro("Não foi possível carregar os usuários.");
      }
    }

    carregarUsuarios();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Lista de Usuários</h1>

      <p>
        <Link to="/">⬅ Voltar para o início</Link>
      </p>

      {erro && <p style={{ color: "red" }}>{erro}</p>}

      {usuarios.length === 0 ? (
        <p>Nenhum usuário encontrado.</p>
      ) : (
        <table border="1" cellPadding="8" style={{ marginTop: 20 }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Email</th>
              <th>Ativo</th>
              <th>Administrador</th>
              <th>Ação</th>
            </tr>
          </thead>

          <tbody>
            {usuarios.map((usuario) => (
              <tr key={usuario.id}>
                <td>{usuario.id}</td>
                <td>
                  <Link to={`/reservas_usuario/${usuario.id}`}>
                    {usuario.nome}
                  </Link>
                </td>
                <td>{usuario.email}</td>
                <td>{usuario.ativo ? "Sim" : "Não"}</td>
                <td>{usuario.admin ? "Sim" : "Não"}</td>
                <td>
                  <Link to={`/usuarios/editar/${usuario.id}`}>Editar</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Botão para criar usuário administrador */}
      <p>Apenas Administradores</p>
      <div style={{ display: "flex", gap: "10px", marginTop: 20 }}>
        <button type="button" onClick={() => navigate("/usuarios/criar_admin")}>
          Criar Usuário
        </button>        
      </div>
    </div>
  );
}
