import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-100">
      <h1 className="text-6xl font-bold text-red-500 mb-4">
        404
      </h1>

      <p className="text-xl mb-6">
        Página não encontrada
      </p>

      <Link
        to="/"
        className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700"
      >
        Voltar
      </Link>
    </div>
  )
}