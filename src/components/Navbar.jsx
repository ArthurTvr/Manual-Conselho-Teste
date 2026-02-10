import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-700">
          Livro de Resoluções Teste
        </h1>


        <nav className="flex gap-6 text-gray-700 font-medium justify-center items-center">
          <Link to="/" className="hover:text-blue-600">
            Início
          </Link>
          <Link to="/login" className="hover:text-blue-600 text-center">
            Área Administrativa
          </Link>
        </nav>
      </div>
    </header>
  );
}
