import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../services/api";

export default function EditarUsuarios() {
  const { usuarioId } = useParams(); // ID vindo da URL
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [ativo, setAtivo] = useState(true);
  const [admin, setAdmin] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  useEffect(() => {
    async function carregarUsuario() {
      try {
        const response = await api.post("/auth/listar_contas");
        const usuario = response.data.find(u => u.id === Number(usuarioId));

        if (!usuario) {
          setErro("Usuário não encontrado!");
          return;
        }

        setNome(usuario.nome);
        setEmail(usuario.email);
        setAtivo(usuario.ativo);
        setAdmin(usuario.admin);
      } catch (err) {
        console.error(err);
        setErro("Não foi possível carregar os dados do usuário.");
      }
    }

    carregarUsuario();
  }, [usuarioId]);

  async function salvarAlteracoes(e) {
  e.preventDefault();
  setErro("");
  setSucesso("");

  try {
    const payload = {
      nome,
      email,
      senha: "", // vazio = não altera a senha
      ativo,
      admin,
    };

    await api.post(`/auth/editar_contas`, payload, {
      params: { usuario_id: usuarioId }
    });

    setSucesso("Usuário atualizado com sucesso!");
    setTimeout(() => navigate("/usuarios"), 1500);
  } catch (err) {
    console.error(err);
    setErro(err.response?.data?.detail || "Erro ao atualizar o usuário.");
  }
}


  return (
    <div style={{ padding: 20 }}>
      <h1>Editar Usuário</h1>

      <p>
        <Link to="/usuarios">⬅ Voltar para a lista de usuários</Link>
      </p>

      {erro && <p style={{ color: "red" }}>{erro}</p>}
      {sucesso && <p style={{ color: "green" }}>{sucesso}</p>}

      <form onSubmit={salvarAlteracoes} style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 10, width: "300px" }}>
        <label>
          Nome:
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            required
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Ativo:
          <input
            type="checkbox"
            checked={ativo}
            onChange={(e) => setAtivo(e.target.checked)}
          />
        </label>

        <label>
          Administrador:
          <input
            type="checkbox"
            checked={admin}
            onChange={(e) => setAdmin(e.target.checked)}
          />
        </label>

        <button type="submit" style={{ padding: "8px 16px", cursor: "pointer" }}>
          Salvar
        </button>
      </form>
    </div>
  );
}
