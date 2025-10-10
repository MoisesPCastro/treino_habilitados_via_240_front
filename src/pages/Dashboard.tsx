import { useEffect, useState } from 'react'
import { api } from '../lib/api'

export default function Dashboard() {
  const [totais, setTotais] = useState({
    alunos: 0,
    aulasHoje: 0,
    pendentes: 0,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [alunosRes, aulasRes, pendRes] = await Promise.all([
          api.get('/alunos'),
          api.get('/aulas/hoje'),
          api.get('/pagamentos/status/pendente'),
        ])

        setTotais({
          alunos: alunosRes.data.length,
          aulasHoje: aulasRes.data.length,
          pendentes: pendRes.data.total ?? pendRes.data.length ?? 0,
        })
      } catch (err) {
        console.error(err)
        setError('Erro ao carregar os dados do dashboard')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) return <p className="text-center mt-10">Carregando dashboard...</p>
  if (error) return <p className="text-center text-red-500 mt-10">{error}</p>

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-semibold mb-10 text-center">📊 Painel de Controle</h1>

      {/* Grid ajustado: apenas 1 coluna */}
      <div className="grid grid-cols-1 gap-8">
        <Card title="Alunos Cadastrados" value={totais.alunos} color="blue" />
        <Card title="Aulas de Hoje" value={totais.aulasHoje} color="green" />
        <Card title="Pagamentos Pendentes" value={totais.pendentes} color="red" />
      </div>
    </div>
  )
}

function Card({
  title,
  value,
  color,
}: {
  title: string
  value: number
  color: 'blue' | 'green' | 'red'
}) {
  const colorMap = {
    blue: 'bg-blue-600',
    green: 'bg-green-600',
    red: 'bg-red-600',
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-10 flex flex-col items-center justify-center h-40">
      <h2 className="text-gray-600 text-lg font-medium mb-3">{title}</h2>
      <div
        className={`text-5xl font-bold text-white ${colorMap[color]} rounded-lg px-8 py-4`}
      >
        {value}
      </div>
    </div>
  )
}
