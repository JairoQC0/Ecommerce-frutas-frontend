// src/components/Header.jsx
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-green-600 text-white shadow-md">
      <div className="container mx-auto max-w-7xl px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold">
          Frutería 🍎
        </Link>
        <nav>
          <Link
            to="/admin"
            className="bg-white text-green-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition"
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
