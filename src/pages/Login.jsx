import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, senha);
      navigate("/admin");
    } catch {
      alert("Login inválido");
    }
  }

  return (
    <form
      onSubmit={handleLogin}
      className="flex flex-col max-w-sm mx-auto mt-20 p-6 border rounded shadow"
    >
      <h2 className="text-xl font-semibold mb-4 text-center">Área do Conselho</h2>

      <label htmlFor="email" className="text-sm font-medium mb-1">
        E-mail
      </label>
      <input
        id="email"
        placeholder="E-mail"
        onChange={(e) => setEmail(e.target.value)}
        className="border rounded px-3 py-2 mb-4"
      />

      <label htmlFor="senha" className="text-sm font-medium mb-1">
        Senha
      </label>
      <input
        id="senha"
        type="password"
        placeholder="Senha"
        onChange={(e) => setSenha(e.target.value)}
        className="border rounded px-3 py-2"
      />

      <button
        type="submit"
        className="mt-4 bg-blue-500 w-full text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Entrar
      </button>
    </form>
  );
}
// Só pra atualizar o git 