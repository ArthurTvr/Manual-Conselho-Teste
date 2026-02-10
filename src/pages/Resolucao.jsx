import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function Resolucao() {
  const { id } = useParams();
  const [resolucao, setResolucao] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function carregar() {
      const ref = doc(db, "resolucoes", id);
      const snap = await getDoc(ref);

      if (snap.exists()) {
        setResolucao(snap.data());
      }
      setLoading(false);
    }
    carregar();
  }, [id]);

  if (loading) return <p className="p-6">Carregando...</p>;

  if (!resolucao) return <p className="p-6">Resolução não encontrada.</p>;

  return (
    <main className="bg-gray-50 min-h-screen">
      <article className="max-w-3xl mx-auto bg-white p-8 mt-10 rounded-xl shadow">
        <span className="text-sm text-blue-600 font-medium">
          {resolucao.categoria}
        </span>

        <h1 className="text-2xl font-bold text-gray-800 mt-2 mb-6">
          {resolucao.titulo}
        </h1>

        <div className="text-gray-700 whitespace-pre-line leading-relaxed">
          {resolucao.conteudo}
        </div>
      </article>
    </main>
  );
}
