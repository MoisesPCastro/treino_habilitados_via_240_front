import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import { Card } from '../components/Card'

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
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-10 text-gray-700 text-center md:text-left">📊 Painel de Controle</h1>

      {/* Grid com 3 colunas, usando o Card importado */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card title="Alunos Cadastrados" value={totais.alunos} color="blue" />
        <Card title="Aulas de Hoje" value={totais.aulasHoje} color="green" />
        <Card title="Pagamentos Pendentes" value={totais.pendentes} color="red" />
      </div>
    </div>
  )
}