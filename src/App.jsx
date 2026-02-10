import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import NovaResolucao from "./pages/NovaResolucao";
import Resolucao from "./pages/Resolucao";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./layouts/AdminLayout";
import PublicLayout from "./layouts/PublicLayout";
import EditarResolucao from "./pages/EditarResolucao";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Rotas públicas */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/resolucao/:id" element={<Resolucao />} />
        </Route>

        {/* Rotas admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Admin />} />
          <Route path="nova" element={<NovaResolucao />} />
          <Route path="editar/:id" element={<EditarResolucao />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
