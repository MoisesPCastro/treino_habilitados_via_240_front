import { useEffect, useState } from 'react'
import { MdPayment } from 'react-icons/md'
import { useSearchParams } from 'react-router-dom'

import { api } from '../../lib/api'
import { Button, Input } from '../../components'
import { useAlert } from '../../context/useAlert'
import { FaPencilAlt, FaTrashAlt } from 'react-icons/fa'

export type TypeStatus = 'pendente' | 'parcial' | 'quitado'

type Pagamento = {
  id: string
  alunoId: string
  valorTotal: number
  valorPago: number
  dataVencimento: string
  status: TypeStatus
  aluno?: { nome: string }
}

export default function Pagamentos() {
  const [pagamentos, setPagamentos] = useState<Pagamento[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [searchParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const { showAlert, showConfirm } = useAlert()

  const alunoId = searchParams.get('alunoId')

  const fetchPagamentos = async (filter?: string) => {
    try {
      const params: Record<string, string> = {}
      if (filter) {
        const cleaned = filter.trim()

        if (/^\d{2}\/\d{2}\/\d{4}$/.test(cleaned)) {
          const [dia, mes, ano] = cleaned.split('/')
          params.dataVencimento = `${ano}-${mes}-${dia}`
        }
        else if (/^\d{4}-\d{2}-\d{2}$/.test(cleaned)) {
          params.dataVencimento = cleaned
        }
        else if (/^\d{3}\.?\d{3}\.?\d{3}-?\d{2}$/.test(cleaned)) {
          params.cpf = cleaned.replace(/\D/g, '')
        }
        else {
          params.nome = cleaned
        }
      }

      if (alunoId) params.alunoId = alunoId

      const { data } = await api.get('/pagamentos', { params })
      setPagamentos(data)
    } catch (error) {
      console.error('Erro ao carregar pagamentos:', error)
      showAlert('Erro ao carregar pagamentos.', 'error')
    }
  }

  useEffect(() => {
    fetchPagamentos()
  }, [alunoId])

  useEffect(() => {
    const delay = setTimeout(() => {
      if (search.trim().length > 0) fetchPagamentos(search)
      else fetchPagamentos()
    }, 500)
    return () => clearTimeout(delay)
  }, [search])

  function handleChange(id: string, field: keyof Pagamento, value: string | number) {
    setPagamentos(prev =>
      prev.map(p => (p.id === id ? { ...p, [field]: value } : p))
    )
  }

  async function handleSave(p: Pagamento) {
    try {
      await api.patch(`/pagamentos/${p.id}`, {
        valorTotal: p.valorTotal,
        valorPago: p.valorPago,
        dataVencimento: p.dataVencimento,
        status: p.status,
      })
      setEditingId(null)
      showAlert('Pagamento atualizado com sucesso!', 'success')
    } catch (error) {
      console.error('Erro ao salvar pagamento:', error)
      showAlert('Erro ao salvar alterações.', 'error')
    }
  }

  const handleDelete = async (id: string) => {
    showConfirm('Tem certeza que deseja excluir este pagamento?', async () => {
      try {
        await api.delete(`/pagamentos/${id}`)
        showAlert('Pagamento excluído com sucesso!', 'success')
        const currentFilter = search.trim().length > 0 ? search : undefined
        await fetchPagamentos(currentFilter)
      } catch (error) {
        console.error('Erro ao excluir pagamento:', error)
        showAlert('Falha ao excluir pagamento.', 'error')
      }
    })
  }


  return (
    <>
      <div className="flex justify-center items-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800 tracking-wide">
          <span className="mr-3 text-blue-600"><MdPayment className="inline w-7 h-7" /></span> Pagamentos
        </h1>
      </div>
      <div className="max-w-6xl mx-auto p-6 bg-white rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-semibold text-gray-800">
            {alunoId ? '💳 Pagamentos do Aluno' : '💳 Todos os Pagamentos'}
          </h1>

          <div className="flex gap-3">
            {alunoId && (
              <Button
                onClick={() => (window.location.href = '/pagamentos')}
                className="text-blue-600 hover:underline"
              >
                Ver todos
              </Button>
            )}

            <Button
              onClick={() =>
                alunoId
                  ? (window.location.href = `/criar/pagamentos?alunoId=${alunoId}`)
                  : (window.location.href = '/criar/pagamentos')
              }
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-md shadow transition"
            >
              + Registrar Pagamento
            </Button>
          </div>
        </div>

        <div className="flex gap-3 mb-5">
          <Input
            placeholder="Buscar por nome, CPF ou data (25/10/2025)"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="flex-1"
          />
        </div>

        {pagamentos.length === 0 ? (
          <p className="text-gray-600">Nenhum pagamento encontrado.</p>
        ) : (
          <table className="w-full border border-gray-300 text-left">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-3 py-2">Aluno</th>
                <th className="border px-3 py-2">Valor Total (R$)</th>
                <th className="border px-3 py-2">Valor Pago (R$)</th>
                <th className="border px-3 py-2">Vencimento</th>
                <th className="border px-3 py-2">Status</th>
                <th className="border px-3 py-2 text-center">Ações</th>
              </tr>
            </thead>
            <tbody>
              {pagamentos.map(p => {
                const isEditing = editingId === p.id
                return (
                  <tr key={p.id} className="hover:bg-gray-50 transition">
                    <td className="border px-3 py-2">
                      {p.aluno?.nome || p.alunoId}
                    </td>

                    <td className="border px-3 py-2">
                      {isEditing ? (
                        <input
                          type="number"
                          value={p.valorTotal}
                          onChange={e =>
                            handleChange(p.id, 'valorTotal', Number(e.target.value))
                          }
                          className="w-24 border rounded px-2 py-1"
                        />
                      ) : (
                        <>R$ {p.valorTotal.toFixed(2)}</>
                      )}
                    </td>

                    <td className="border px-3 py-2">
                      {isEditing ? (
                        <input
                          type="number"
                          value={p.valorPago}
                          onChange={e =>
                            handleChange(p.id, 'valorPago', Number(e.target.value))
                          }
                          className="w-24 border rounded px-2 py-1"
                        />
                      ) : (
                        <>R$ {p.valorPago.toFixed(2)}</>
                      )}
                    </td>

                    <td className="border px-3 py-2">
                      {isEditing ? (
                        <input
                          type="date"
                          value={new Date(p.dataVencimento)
                            .toISOString()
                            .slice(0, 10)}
                          onChange={e =>
                            handleChange(p.id, 'dataVencimento', e.target.value)
                          }
                          className="border rounded px-2 py-1"
                        />
                      ) : (
                        new Date(p.dataVencimento).toLocaleDateString('pt-BR')
                      )}
                    </td>

                    <td className="border px-3 py-2">
                      {isEditing ? (
                        <select
                          value={p.status}
                          onChange={e =>
                            handleChange(p.id, 'status', e.target.value)
                          }
                          className="border rounded px-2 py-1"
                        >
                          <option value="pendente">Pendente</option>
                          <option value="parcial">Parcial</option>
                          <option value="quitado">Quitado ✅</option>
                        </select>
                      ) : (
                        <span
                          className={`px-2 py-1 rounded text-white text-sm ${p.status === 'quitado'
                            ? 'bg-green-500'
                            : p.status === 'parcial'
                              ? 'bg-yellow-500'
                              : 'bg-red-500'
                            }`}
                        >
                          {p.status}
                        </span>
                      )}
                    </td>

                    <td className="border px-3 py-2 text-center">
                      {isEditing ? (
                        <>
                          <button
                            onClick={() =>
                              showConfirm('Salvar a atualização do pagamento?', () => handleSave(p))
                            }
                            className="text-green-600 font-semibold hover:underline mr-2"
                          >
                            Salvar
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="text-gray-500 hover:underline"
                          >
                            / Cancelar
                          </button>
                        </>
                      ) : (
                        <div className="flex items-center justify-center gap-3">

                          <div className="flex justify-end gap-2 pt-2">
                            <button
                              onClick={() => setEditingId(p.id)}
                              title="Editar Aula"
                              className="p-2 rounded-full text-blue-600 hover:bg-blue-100 transition duration-150 shadow-md"
                            >
                              <FaPencilAlt className="w-4 h-4" />
                            </button>

                            <button
                              onClick={() => handleDelete(p.id)}
                              title="Excluir Aula"
                              className="p-2 rounded-full text-red-600 hover:bg-red-100 transition duration-150 shadow-md"
                            >
                              <FaTrashAlt className="w-4 h-4" />
                            </button>
                          </div>


                        </div>
                      )}
                    </td>

                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>
    </>
  )
}
