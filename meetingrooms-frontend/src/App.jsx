import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./hooks/useAuth";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ListarSalas from "./pages/ListarSalas";
import EditarSala from "./pages/EditarSala";
import CriarSala from "./pages/CriarSala";
import ListarReservasSala from "./pages/ListarReservasSala";
import ListarUsuarios from "./pages/ListarUsuarios";
import EditarUsuarios from "./pages/EditarUsuarios";
import ListarReservasUsuario from "./pages/ListarReservasUsuario";
import EditarReserva from "./pages/EditarReserva";
import CriarReserva from "./pages/CriarReserva";
import CriarUsuario from "./pages/CriarUsuario";
import CriarUsuarioAdm from "./pages/CriarUsuarioAdm";
import TrocarSenha from "./pages/TrocarSenha";
import ListarReservasData from "./pages/ListarReservasData";

import PrivateRoute from "./routes/PrivateRoute";


function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* rota de login */}
          <Route path="/login" element={<Login />} />

          {/* rota protegida (home) */}
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />

          {/* rota de lisagem de salas */}
          <Route
            path="/salas"
            element={
              <PrivateRoute>
                <ListarSalas />
              </PrivateRoute>
            }
          />

          {/* rota de edição de salas */}
          <Route
            path="/salas/:id/editar"
            element={
              <PrivateRoute>
                <EditarSala />
              </PrivateRoute>
            }
          />

          {/* rota de criação de salas */}
          <Route
            path="/salas/criar"
            element={
              <PrivateRoute>
                <CriarSala />
              </PrivateRoute>
            }
          />

          {/* rota de listar reservas por sala */}
          <Route 
            path="/reservas_sala/:salaId"
            element={
              <PrivateRoute>
                <ListarReservasSala />
              </PrivateRoute>
            }
          />

          {/* rota de lisagem de usuarios */}
          <Route
            path="/usuarios"
            element={
              <PrivateRoute>
                <ListarUsuarios />
              </PrivateRoute>
            }
          />

          {/* rota de edição de usuarios */}
          <Route
            path="/usuarios/editar/:usuarioId"
            element={
              <PrivateRoute>
                <EditarUsuarios />
              </PrivateRoute>
            }
          />

          {/* rota de listar reservas por usuario */}
          <Route 
            path="/reservas_usuario/:usuarioId"
            element={
              <PrivateRoute>
                <ListarReservasUsuario />
              </PrivateRoute>
            }
          />

          {/* rota de edição de reservas */}
          <Route
            path="/reservas/editar/:reservaId"
            element={
              <PrivateRoute>
                <EditarReserva />
              </PrivateRoute>
            }
          />

          {/* rota de criação de reservas */}
          <Route
            path="/reservas/criar"
            element={
              <PrivateRoute>
                <CriarReserva />
              </PrivateRoute>
            }
          />

          {/* rota para criar usuário */}
          <Route 
            path="/criar_usuario" 
            element={
                <CriarUsuario />
            }
          />

          {/* rota para criação usuario ADM */}
          <Route
            path="/usuarios/criar_admin" 
            element={
              <PrivateRoute>
                <CriarUsuarioAdm />
              </PrivateRoute>
            }
          />

          {/* rota para Troca de Senha */}
          <Route
            path="/trocar_senha" 
            element={
              <PrivateRoute>
                <TrocarSenha />
              </PrivateRoute>
            }
          />

          {/* rota de busca de reservas por data */}
          <Route
            path="/reservas/buscar_por_data"
            element={
              <PrivateRoute>
                <ListarReservasData />
              </PrivateRoute>
            }
          />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
