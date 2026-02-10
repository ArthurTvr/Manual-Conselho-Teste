export default function ConfirmModal({
  aberto,
  titulo = "Confirmar ação",
  mensagem,
  onConfirmar,
  onCancelar,
  textoConfirmar = "Confirmar",
  textoCancelar = "Cancelar",
}) {
  if (!aberto) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Fundo escuro */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onCancelar}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-xl shadow-lg w-full max-w-md p-6 z-10 animate-fade-in">
        <h2 className="text-xl font-bold text-gray-800 mb-3">
          {titulo}
        </h2>

        <p className="text-gray-600 mb-6">
          {mensagem}
        </p>

        <div className="flex justify-end gap-3">
          <button
            onClick={onCancelar}
            className="px-4 py-2 rounded-lg border text-gray-700 hover:bg-gray-100"
          >
            {textoCancelar}
          </button>

          <button
            onClick={onConfirmar}
            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
          >
            {textoConfirmar}
          </button>
        </div>
      </div>
    </div>
  );
}
