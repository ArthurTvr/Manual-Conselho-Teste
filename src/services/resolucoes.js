import {
  collection,
  addDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";
import { deleteDoc, doc } from "firebase/firestore";



// LISTAR
export async function listarResolucaoPublicas() {
  const q = query(
    collection(db, "resolucoes"),
    orderBy("data", "desc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));
}

// CRIAR
export async function criarResolucao(dados) {
  await addDoc(collection(db, "resolucoes"), {
    ...dados,
    data: serverTimestamp(),
    status: "ativo",
  });
}

export async function deletarResolucao(id) {
  const ref = doc(db, "resolucoes", id);
  await deleteDoc(ref);
}
