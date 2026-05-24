import { useEffect, useState } from 'react'
import api from '../services/api'
import Header from '../components/Header'

export default function Dashboard() {
  const [usuarios, setUsuarios] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function carregarUsuarios() {
      try {
        const response = await api.get('/users')
        setUsuarios(response.data)
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    carregarUsuarios()
  }, [])

  return (
    <div className="min-h-screen bg-slate-100">
      <Header />

      <div className="p-8">
        <h1 className="text-3xl font-bold mb-6">
          Dashboard
        </h1>

        {loading ? (
          <p>Carregando...</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {usuarios.map((usuario) => (
              <div
                key={usuario.id}
                className="bg-white p-4 rounded-xl shadow"
              >
                <h2 className="font-bold text-lg">
                  {usuario.name}
                </h2>

                <p>{usuario.email}</p>
                <p>{usuario.phone}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}