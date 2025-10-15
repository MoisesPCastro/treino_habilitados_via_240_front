import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiInfo, FiTrash2 } from 'react-icons/fi'
import { FaPencilAlt, FaWhatsapp } from 'react-icons/fa'

import { useAlert } from '../../context/useAlert'
import { api } from '../../lib/api'
import { Button, Input } from '../../components'
import AlunoDetalhesModal from '../../components/modal/alunoDetalhesModal'
import { WhatsAppSenderModal } from '../../components/modal/whatsAppSendeModal'
import type { IAlunos, SelectedAlunoForMsg } from '../../utils/interfaces'

export default function Alunos() {
  const [alunos, setAlunos] = useState<IAlunos[]>([])
  const [selectedAluno, setSelectedAluno] = useState<string | null>(null)

  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false)
  const [alunoParaMsg, setAlunoParaMsg] = useState<SelectedAlunoForMsg | null>(null)

  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { showAlert, showConfirm } = useAlert()

  const fetchAlunos = async (filter?: string) => {
    try {
      setLoading(true)
      const params: Record<string, string> = {}
      if (filter) {
        if (/^\d/.test(filter.replace(/\D/g, ''))) params.cpf = filter.replace(/\D/g, '')
        else params.nome = filter
      }
      const { data } = await api.get<IAlunos[]>('/alunos', { params })
      setAlunos(data)
    } catch (error) {
      console.error('Erro ao carregar alunos:', error)
      showAlert('Falha ao carregar lista de alunos.', 'error')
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

  const handleDelete = async (id: string) => {
    showConfirm('Tem certeza que deseja excluir este aluno?', async () => {
      try {
        await api.delete(`/alunos/${id}`)
        showAlert('Aluno removido com sucesso!', 'success')
        fetchAlunos()
      } catch (error) {
        console.error('Erro ao excluir aluno:', error)
        showAlert('Falha ao excluir aluno.', 'error')
      }
    })
  }

  const handleOpenWhatsAppModal = (aluno: IAlunos) => {
    setAlunoParaMsg({
      id: aluno.id,
      nome: aluno.nome,
      telefone: aluno.telefone || '',
    })
    setIsWhatsAppModalOpen(true)
  }

  const handleCloseWhatsAppModal = () => {
    setIsWhatsAppModalOpen(false)
    setAlunoParaMsg(null)
  }

  return (
    <div className="p-6">
      <div className="flex justify-center items-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800 tracking-wide">
          <span className="mr-3 text-blue-500">🎓</span> Alunos
        </h1>
      </div>

      <div className="flex justify-between items-center mb-6">
        <Button
          onClick={() => navigate('/criar/alunos')}
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition shadow-lg whitespace-nowrap"
        >
          Cadastrar Alunos
        </Button>
        <div className="max-w-sm">
          <Input
            placeholder="Buscar por nome ou CPF"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {loading ? (
        <p className="text-gray-600">Carregando...</p>
      ) : (
        <table className="w-full bg-white shadow-lg rounded-xl overflow-hidden">
          <thead className="bg-gray-100 border-b-2 border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Nome</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">CPF</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Telefone</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">CNH</th>
              <th className="w-48 px-4 py-3 text-center text-sm font-semibold text-gray-700">Ações</th>
            </tr>
          </thead>
          <tbody>
            {alunos.map(a => (
              <tr
                key={a.id}
                className="border-b border-gray-100 hover:bg-blue-50 transition duration-150"
              >
                <td className="px-4 py-3">{a.nome}</td>
                <td className="px-4 py-3">{a.cpf}</td>
                <td className="px-4 py-3">{a.telefone}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${a.status === 'ativo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {a.status}
                  </span>
                </td>
                <td className="px-4 py-3">{a.categoriaCnh}</td>

                <td className="px-4 py-3">
                  <div className="flex justify-center items-center space-x-2">
                    <Button
                      onClick={() => setSelectedAluno(a.id)}
                      className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 transition duration-150 shadow-md"
                      title="Ver Detalhes"
                    >
                      <FiInfo className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={() => handleOpenWhatsAppModal(a)}
                      className="p-2 rounded-full bg-[green] text-white hover:bg-green-600 transition duration-150 shadow-md"
                      title="Enviar Mensagem"
                      disabled={!a.telefone}
                    >
                      <FaWhatsapp className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={() => navigate(`/criar/alunos?id=${a.id}`)}
                      className="p-2 rounded-full bg-yellow-500 text-white hover:bg-yellow-600 transition duration-150 shadow-md"
                      title="Editar Aluno"
                    >
                      <FaPencilAlt className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={() => handleDelete(a.id)}
                      className="p-2 rounded-full bg-red-600 text-white hover:bg-red-700 transition duration-150 shadow-md"
                      title="Excluir Aluno"
                    >
                      <FiTrash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {selectedAluno && (
        <AlunoDetalhesModal
          idUser={selectedAluno}
          onClose={() => setSelectedAluno(null)}
        />
      )}

      {isWhatsAppModalOpen && alunoParaMsg && (
        <WhatsAppSenderModal
          isOpen={isWhatsAppModalOpen}
          onClose={handleCloseWhatsAppModal}
          alunoNome={alunoParaMsg.nome}
          alunoTelefone={alunoParaMsg.telefone}
        />
      )}
    </div>
  )
}
