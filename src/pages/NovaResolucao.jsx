import { useState } from "react";
import { criarResolucao } from "../services/resolucoes";
import { useNavigate } from "react-router-dom";

export default function NovaResolucao() {
  const [titulo, setTitulo] = useState("");
  const [categoria, setCategoria] = useState("");
  const [conteudo, setConteudo] = useState("");
  const [salvando, setSalvando] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    if (!titulo || !categoria || !conteudo) {
      alert("Preencha todos os campos");
      return;
    }

    try {
      setSalvando(true);

      await criarResolucao({
        titulo,
        categoria,
        conteudo,
        data: new Date(),
        status: "ativo"
      });

      navigate("/admin");
    } catch (err) {
      console.error(err);
      alert("Erro ao publicar resolução");
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center p-6">
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-lg p-8">
        
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Nova Resolução
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Título */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Título
            </label>
            <input
              type="text"
              value={titulo}
              onChange={e => setTitulo(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ex: Uso do Salão Social"
            />
          </div>

          {/* Categoria */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Categoria
            </label>
            <input
              type="text"
              value={categoria}
              onChange={e => setCategoria(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Ex: Patrimônio / Eventos / Som"
            />
          </div>

          {/* Conteúdo */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Conteúdo da Resolução
            </label>
            <textarea
              rows="8"
              value={conteudo}
              onChange={e => setConteudo(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              placeholder="Descreva aqui o texto completo da resolução..."
            />
          </div>

          {/* Botões */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={() => navigate("/admin")}
              className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={salvando}
              className={`px-6 py-2 rounded-lg text-white font-medium transition
                ${salvando 
                  ? "bg-blue-400 cursor-not-allowed" 
                  : "bg-blue-600 hover:bg-blue-700"}
              `}
            >
              {salvando ? "Publicando..." : "Publicar"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
