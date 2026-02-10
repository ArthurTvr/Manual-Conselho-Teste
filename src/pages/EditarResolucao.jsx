import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function EditarResolucao() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [titulo, setTitulo] = useState("");
  const [categoria, setCategoria] = useState("");
  const [conteudo, setConteudo] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregar() {
      const ref = doc(db, "resolucoes", id);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        const data = snap.data();
        setTitulo(data.titulo || "");
        setCategoria(data.categoria || "");
        setConteudo(data.conteudo || "");
      }

      setLoading(false);
    }
    carregar();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();

    const ref = doc(db, "resolucoes", id);
    await updateDoc(ref, {
      titulo,
      categoria,
      conteudo,
    });

    navigate("/admin");
  }

  if (loading) {
    return <p className="p-6">Carregando...</p>;
  }

  return (
    <div className="max-w-3xl p-6">
      <h1 className="text-2xl font-bold mb-6">Editar Resolução</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          value={titulo}
          onChange={e => setTitulo(e.target.value)}
          placeholder="Título"
          className="w-full border rounded-lg px-4 py-2"
        />

        <input
          value={categoria}
          onChange={e => setCategoria(e.target.value)}
          placeholder="Categoria"
          className="w-full border rounded-lg px-4 py-2"
        />

        <textarea
          value={conteudo}
          onChange={e => setConteudo(e.target.value)}
          placeholder="Conteúdo"
          rows={6}
          className="w-full border rounded-lg px-4 py-2"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg"
        >
          Salvar alterações
        </button>
      </form>
    </div>
  );
}
