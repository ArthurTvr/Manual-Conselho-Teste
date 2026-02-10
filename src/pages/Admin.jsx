import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  listarResolucaoPublicas,
  deletarResolucao,
} from "../services/resolucoes";
import ConfirmModal from "../components/ConfirmModal";


export default function Admin() {
  const [resolucoes, setResolucoes] = useState([]);
  const [busca, setBusca] = useState("");

  // modal
  const [modalAberto, setModalAberto] = useState(false);
  const [resolucaoSelecionada, setResolucaoSelecionada] = useState(null);

  useEffect(() => {
    async function carregar() {
      const dados = await listarResolucaoPublicas();
      setResolucoes(dados);
    }
    carregar();
  }, []);

  // 🔍 filtro por palavra-chave
  const resolucoesFiltradas = resolucoes.filter((res) => {
    const textoBusca = busca.toLowerCase();

    return (
      res.titulo?.toLowerCase().includes(textoBusca) ||
      res.categoria?.toLowerCase().includes(textoBusca) ||
      res.conteudo?.toLowerCase().includes(textoBusca)
    );
  });

  // 🗑️ abrir modal
  function abrirModal(resolucao) {
    setResolucaoSelecionada(resolucao);
    setModalAberto(true);
  }

  function fecharModal() {
    setModalAberto(false);
    setResolucaoSelecionada(null);
  }

  async function confirmarExclusao() {
    if (!resolucaoSelecionada) return;

    await deletarResolucao(resolucaoSelecionada.id);

    setResolucoes((prev) =>
      prev.filter((r) => r.id !== resolucaoSelecionada.id)
    );

    fecharModal();
  }


  
  return (
    <div className="space-y-6">
      {/* Topo */}
      <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <input
          type="text"
          placeholder="Buscar por palavra-chave..."
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          className="border rounded-lg px-4 py-2 w-full md:max-w-sm"
        />

        <Link
          to="/admin/nova"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg text-center"
        >
          Nova resolução
        </Link>
      </div>

      {/* MOBILE — Cards */}
      <div className="grid gap-4 md:hidden">
        {resolucoesFiltradas.map((res) => (
          <div
            key={res.id}
            className="bg-white p-4 rounded-lg shadow border space-y-3"
          >
            <div>
              <h3 className="font-bold text-lg">{res.titulo}</h3>
              <p className="text-sm text-gray-500">{res.categoria}</p>
            </div>

            <div className="flex gap-4">
              <Link
                to={`/admin/editar/${res.id}`}
                className="text-blue-600 font-medium"
              >
                Editar
              </Link>

              <button
                onClick={() => abrirModal(res)}
                className="text-red-600 font-medium"
              >
                Apagar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* DESKTOP — Tabela */}
      <div className="hidden md:block">
        <table className="w-full border bg-white rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-3">Título</th>
              <th className="text-left p-3">Categoria</th>
              <th className="text-left p-3">Ações</th>
            </tr>
          </thead>

          <tbody>
            {resolucoesFiltradas.map((res) => (
              <tr key={res.id} className="border-t">
                <td className="p-3">{res.titulo}</td>
                <td className="p-3">{res.categoria}</td>
                <td className="p-3 space-x-4">
                  <Link
                    to={`/admin/editar/${res.id}`}
                    className="text-blue-600 hover:underline"
                  >
                    Editar
                  </Link>

                  <button
                    onClick={() => abrirModal(res)}
                    className="text-red-600 hover:underline"
                  >
                    Apagar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Nenhum resultado */}
      {resolucoesFiltradas.length === 0 && (
        <p className="text-center text-gray-500">
          Nenhuma resolução encontrada.
        </p>
      )}

      {/* MODAL */}
      <ConfirmModal
        aberto={modalAberto}
        titulo="Excluir resolução"
        mensagem={`Tem certeza que deseja excluir a resolução "${resolucaoSelecionada?.titulo}"? Essa ação não pode ser desfeita.`}
        onConfirmar={confirmarExclusao}
        onCancelar={fecharModal}
        textoConfirmar="Excluir"
      />
    </div>
  );
}
