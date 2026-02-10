import { useEffect, useState } from "react";
import { listarResolucaoPublicas } from "../services/resolucoes";
import Footer from "../components/Footer";
import { ChevronDown } from "lucide-react";

export default function Home() {
  const [resolucoes, setResolucoes] = useState([]);
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos");
  const [busca, setBusca] = useState(""); // ✅ ADICIONADO
  const [abertaId, setAbertaId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregar() {
      try {
        const dados = await listarResolucaoPublicas();
        setResolucoes(dados);
      } catch (error) {
        console.error("Erro ao carregar resoluções:", error);
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, []);

  const categorias = [
    "Todos",
    ...Array.from(
      new Set(resolucoes.map((r) => r.categoria).filter(Boolean)),
    ).sort((a, b) => a.localeCompare(b, "pt-BR")),
  ];

  const resolucoesFiltradas = resolucoes.filter((r) => {
    const textoBusca = busca.toLowerCase();

    const bateBusca =
      r.titulo?.toLowerCase().includes(textoBusca) ||
      r.categoria?.toLowerCase().includes(textoBusca) ||
      r.conteudo?.toLowerCase().includes(textoBusca);

    const bateCategoria =
      categoriaSelecionada === "Todos" || r.categoria === categoriaSelecionada;

    return bateBusca && bateCategoria;
  });

  function toggleCard(id) {
    setAbertaId((prev) => (prev === id ? null : id));
  }

  function destacarTexto(texto, busca) {
    if (!busca) return texto;

    const regex = new RegExp(`(${busca})`, "gi");

    return texto.split(regex).map((parte, index) =>
      parte.toLowerCase() === busca.toLowerCase() ? (
        <mark key={index} className="bg-yellow-300/60 font-semibold">
          {parte}
        </mark>
      ) : (
        parte
      ),
    );
  }

  return (
    <main className="bg-gray-50 min-h-screen flex-1">
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Resoluções do Conselho (Área de testes)
          </h1>

          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <input
              type="text"
              placeholder="Buscar por palavra-chave..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="border rounded-lg px-4 py-2 bg-white shadow-sm w-full sm:w-64"
            />

            <select
              value={categoriaSelecionada}
              onChange={(e) => setCategoriaSelecionada(e.target.value)}
              className="border rounded-lg px-4 py-2 bg-white shadow-sm"
            >
              {categorias.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading && <p className="text-gray-500">Carregando...</p>}

        {/* GRID */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {resolucoesFiltradas.map((res) => {
            const aberta = abertaId === res.id;

            return (
              <div
                key={res.id}
                onClick={() => toggleCard(res.id)}
                className={`bg-white border rounded-xl shadow-sm p-6 cursor-pointer transition
                  ${aberta ? "ring-2 ring-blue-500" : "hover:shadow-md"}
                `}
              >
                <span className="text-sm text-blue-600 font-medium">
                  {destacarTexto(res.categoria || "Sem categoria", busca)}
                </span>

                <div className="flex justify-between items-start mt-2 mb-3">
                  <h2 className="text-lg font-semibold text-gray-800 pr-4">
                    {destacarTexto(res.titulo || "Sem título", busca)}
                  </h2>

                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 transition-transform duration-200
                    ${aberta ? "rotate-180" : ""}
                    `}
                  />
                </div>

                {/* CONTEÚDO */}
                <div
                  className={`text-gray-700 text-sm whitespace-pre-line transition-all
                    ${
                      aberta
                        ? "max-h-60 overflow-y-auto"
                        : "max-h-16 overflow-hidden"
                    }
                  `}
                >
                  {destacarTexto(res.conteudo || "", busca)}
                </div>

                <div className="mt-4 text-xs text-gray-500">
                  {res.data?.toDate
                    ? res.data.toDate().toLocaleDateString("pt-BR")
                    : ""}
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <Footer />
    </main>
  );
}
