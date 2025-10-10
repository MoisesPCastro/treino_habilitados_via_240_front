import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import type { TAula } from '../utils/types'

export default function AulasHoje() {
  const [aulas, setAulas] = useState<TAula[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchAulas = async () => {
      try {
        const res = await api.get<TAula[]>('/aulas/hoje')
        setAulas(res.data)
      } catch (err) {
        console.error(err)
        setError('Erro ao carregar as aulas de hoje')
      } finally {
        setLoading(false)
      }
    }

    fetchAulas()
  }, [])

  if (loading) return <p className="text-center mt-10">Carregando aulas...</p>
  if (error) return <p className="text-center text-red-500 mt-10">{error}</p>

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-semibold mb-4 text-center">📅 Aulas de Hoje</h1>

      {aulas.length === 0 ? (
        <p className="text-gray-500 text-center">Nenhuma aula encontrada para hoje.</p>
      ) : (
        <ul className="space-y-3">
          {aulas.map((a) => (
            <li
              key={a.id}
              className="p-4 bg-white rounded-lg shadow flex flex-col sm:flex-row sm:justify-between sm:items-center"
            >
              <div>
                <p className="font-medium text-gray-900">
                  {a.hora} — {a.aluno.nome}
                </p>
                <p className="text-sm text-gray-600">
                  Categoria: {a.aluno.categoriaCnh} — {a.aluno.telefone}
                </p>
              </div>

              <div className="mt-2 sm:mt-0 text-sm">
                <span
                  className={`px-3 py-1 rounded-full text-white ${
                    a.status === 'concluida'
                      ? 'bg-green-600'
                      : a.status === 'agendada'
                      ? 'bg-blue-600'
                      : 'bg-gray-500'
                  }`}
                >
                  {a.status}
                </span>

                <span
                  className={`ml-2 px-3 py-1 rounded-full ${
                    a.paga ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}
                >
                  {a.paga ? 'Paga' : 'Pendente'}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
