import { useEffect, useState } from 'react'
import { api } from '../../lib/api'
import { Button, Input } from '../../components'
import { useNavigate } from 'react-router-dom'
import ModalAlunos from '../../components/Modal'

export default function Alunos() {
  const [alunos, setAlunos] = useState<any[]>([])
  const [selectedAluno, setSelectedAluno] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const fetchAlunos = async (filter?: string) => {
    try {
      setLoading(true)
      const params: Record<string, string> = {}

      if (filter) {
        if (/^\d/.test(filter.replace(/\D/g, ''))) {
          params.cpf = filter
        } else {
          params.nome = filter
        }
      }

      const { data } = await api.get('/alunos', { params })
      setAlunos(data)
    } catch (error) {
      console.error('Erro ao carregar alunos:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAlunos()
  }, [])

  useEffect(() => {
    const delay = setTimeout(() => {
      if (search.trim().length > 0) fetchAlunos(search)
      else fetchAlunos()
    }, 500)
    return () => clearTimeout(delay)
  }, [search])

  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">Alunos</h1>

      <div className="flex gap-2 mb-4">
        <Input
          placeholder="Buscar por nome ou CPF"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <Button onClick={() => navigate('/criar/alunos')}>
          Cadastrar
        </Button>
      </div>

      {loading ? (
        <p className="text-gray-600">Carregando...</p>
      ) : (
        <table className="w-full border border-gray-300">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-2 py-1 text-left">Nome</th>
              <th className="border px-2 py-1 text-left">Telefone</th>
              <th className="border px-2 py-1 text-left">Status</th>
              <th className="border px-2 py-1 text-left">CNH</th>
              <th className="border px-2 py-1">Ações</th>
            </tr>
          </thead>
          <tbody>
            {alunos.map((a, index) => (
              <tr
                key={a.id}
                className={index % 2 === 0 ? 'bg-white' : 'bg-blue-50'}
              >
                <td className="border px-2 py-1">{a.nome}</td>
                <td className="border px-2 py-1">{a.telefone}</td>
                <td className="border px-2 py-1">{a.status}</td>
                <td className="border px-2 py-1">{a.categoriaCnh}</td>
                <td className="border px-2 py-1 text-center">
                  <Button
                    onClick={() => setSelectedAluno(a.id)}
                    className="bg-white border-none text-primary font-semibold px-4 py-2 rounded-md hover:bg-secondary hover:text-white transition-colors"
                  >
                    Info Aluno
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {selectedAluno && (
        <ModalAlunos
          idUser={selectedAluno}
          onClose={() => setSelectedAluno(null)}
        />
      )}
    </div>
  )
}
