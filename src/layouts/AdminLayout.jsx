import { Link, Outlet, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Footer from "../components/Footer";

export default function AdminLayout() {
  const navigate = useNavigate();
  const [menuAberto, setMenuAberto] = useState(false);
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    setUsuario(localStorage.getItem("adminUser"));
  }, []);

  function sair() {
    localStorage.removeItem("adminAuth");
    localStorage.removeItem("adminUser");
    navigate("/");
  }

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside
        className={`
          fixed z-40 inset-y-0 left-0 w-64 bg-blue-700 text-white
          transform transition-transform duration-200
          ${menuAberto ? "translate-x-0" : "-translate-x-full"}
          md:static md:translate-x-0
        `}
      >
        <div className="p-6 text-xl font-bold border-b border-blue-600">
          Conselho
        </div>

        <nav className="p-4 space-y-2">
          <Link
            to="/admin"
            onClick={() => setMenuAberto(false)}
            className="block px-4 py-2 rounded hover:bg-blue-600"
          >
            📄 Resoluções
          </Link>

          <Link
            to="/admin/nova"
            onClick={() => setMenuAberto(false)}
            className="block px-4 py-2 rounded hover:bg-blue-600"
          >
            ➕ Nova Resolução
          </Link>
        </nav>
      </aside>

      {/* Overlay mobile */}
      {menuAberto && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setMenuAberto(false)}
        />
      )}

      {/* Conteúdo */}
      <main className="flex-1 px-8 pt-8 bg-gray-100">
        {/* Topbar */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden text-2xl"
              onClick={() => setMenuAberto(true)}
            >
              ☰
            </button>

            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-800">
                Painel Administrativo
              </h2>

              {usuario && (
                <p className="text-sm text-gray-500">
                  Usuário: <span className="font-medium">{usuario}</span>
                </p>
              )}
            </div>
          </div>

          <button
            onClick={sair}
            className="px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Sair
          </button>
        </div>

        <Outlet />
        <Footer />
      </main>
    </div>
  );
}
