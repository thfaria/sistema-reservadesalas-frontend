import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Bem-vindo ao Sistema de Reserva de Salas de Reunião</h1>
      <p>Você está logado 😎</p>

      <p>
        <a href="/usuarios">➡ Listar Usuários</a>
      </p>

      <p>
        <a href="/salas">➡ Listar Salas</a>
      </p>

      <p>
        <a href="/reservas/criar">➡ Reservar uma Sala</a>
      </p>

      <p>
        <a href="/reservas/buscar_por_data">➡ Buscar Reservas por Data</a>
      </p>

      <div style={{ display: "flex", gap: "10px", marginTop: 20 }}>
        <button onClick={() => navigate("/trocar_senha")}>
          Trocar Senha
        </button>

        <button onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}
