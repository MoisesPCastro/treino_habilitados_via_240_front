import type { JSX } from 'react'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaBook, FaPencilAlt, FaTrashAlt } from 'react-icons/fa'

import { Button } from '../../components/Button'
import { Input } from '../../components/Input'
import { APP_LABELS } from '../../constants/labels'
import type { IAula } from '../../utils/interfaces'
import type { TAulaStatus } from '../../utils/types'
import { formatarData } from '../../utils/date/formatDate'
import { api } from '../../lib/api'
import { useAlert } from '../../context/useAlert'
import { cn } from '../../utils/cn'


interface StatusBadgeProps {
  status: TAulaStatus;
}

const StatusBadge = ({ status }: StatusBadgeProps): JSX.Element => {
  const statusMap: Record<TAulaStatus, { label: string, classes: string }> = {
    'concluida': { label: 'Concluída', classes: 'bg-green-100 text-green-800' },
    'agendada': { label: 'Agendada', classes: 'bg-blue-100 text-blue-800' },
    'cancelada': { label: 'Cancelada', classes: 'bg-gray-200 text-gray-600' },
  }

  const { label, classes } = statusMap[status]
  return (
    <span className={`px-4 py-1.5 rounded-full uppercase ${classes}`}>
      {label}
    </span>
  )
}

interface PaymentBadgeProps {
  isPaid: boolean;
}

const PaymentBadge = ({ isPaid }: PaymentBadgeProps): JSX.Element => {
  const classes = isPaid ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
  return (
    <span className={`px-4 py-1.5 rounded-full uppercase ${classes}`}>
      {isPaid ? 'Pago' : 'Pendente'}
    </span>
  )
}


export default function AulasHoje(): JSX.Element {
  const [aulas, setAulas] = useState<IAula[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isTodayView, setIsTodayView] = useState(false)
  const [search, setSearch] = useState('')

  const { showAlert, showConfirm } = useAlert()
  const apiRoute = isTodayView ? '/aulas/hoje' : '/aulas'
  const navigate = useNavigate()

  const fetchAulas = async (filter?: string) => {
    setLoading(true)
    setError(null)

    try {
      const params: Record<string, string> = {}

      if (filter) {
        const cleaned = filter.trim()

        if (/^\d{2}\/\d{2}\/\d{4}$/.test(cleaned)) {
          const [dia, mes, ano] = cleaned.split('/')
          params.data = `${ano}-${mes}-${dia}`
        }
        else if (/^\d{4}-\d{2}-\d{2}$/.test(cleaned)) {
          params.data = cleaned
        }
        else if (/^\d{3}\.?\d{3}\.?\d{3}-?\d{2}$/.test(cleaned)) {
          params.cpf = cleaned.replace(/\D/g, '')
        }
        else {
          params.nome = cleaned
        }
      }

      const { data } = await api.get<IAula[]>(apiRoute, { params })
      const sortedAulas = data.sort(
        (a, b) => a.data.localeCompare(b.data) || a.hora.localeCompare(b.hora)
      )

      setAulas(sortedAulas)
    } catch (err) {
      console.error(err)
      setError(APP_LABELS.STATUS_ERROR)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAulas()
  }, [isTodayView])

  useEffect(() => {
    const delay = setTimeout(() => {
      if (search.trim().length > 0) fetchAulas(search)
      else fetchAulas()
    }, 500)

    return () => clearTimeout(delay)
  }, [search])

  const handleDelete = (id: string) => {
    showConfirm('Tem certeza que deseja excluir esta aula?', async () => {
      try {
        await api.delete(`/aulas/${id}`)
        showAlert('Aula excluída com sucesso!', 'success')
        search.trim().length > 0 ? fetchAulas(search) : fetchAulas()
      } catch (e) {
        console.error(e)
        showAlert('Falha ao excluir a aula.', 'error')
      }
    })
  }

  const handleEdit = (id: string) => {
    navigate(`/criar/aulas?id=${id}`)
  }

  if (loading) return <p className="text-center mt-10 text-gray-600">{APP_LABELS.STATUS_LOADING}</p>
  if (error) return <p className="text-center text-red-600 mt-10">{error}</p>

  const title = isTodayView ? APP_LABELS.AULAS_HOJE : APP_LABELS.AULAS

  return (
    <div className="p-6">

      <div className="flex justify-center items-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800 tracking-wide">
          <span className="mr-3 text-blue-600"><FaBook className="inline w-7 h-7" /></span> {title}
        </h1>
      </div>

      <div className="flex justify-between items-center mb-8">
        <Link to="/criar/aulas" className="inline-block">
          <Button
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition shadow-lg whitespace-nowrap"
          >
            + Cadastrar Aula
          </Button>
        </Link>
        <div className="flex items-center space-x-4">
          <div className="max-w-sm">
            <Input
              placeholder="Buscar por nome, CPF ou data (dia/mês/ano)"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex rounded-full p-1 bg-gray-100 shadow-inner">
            <Button
              onClick={() => setIsTodayView(false)}
              disabled={!isTodayView}
              className={cn(
                'text-sm font-medium transition duration-200 px-4 rounded-full mr-1',
                !isTodayView && 'bg-blue-600 text-white shadow-md',
                isTodayView && 'bg-white text-primary border border-primary'
              )}
            >
              Todas
            </Button>

            <Button
              onClick={() => setIsTodayView(true)}
              disabled={isTodayView}
              className={cn(
                'text-sm font-medium transition duration-200 px-4 rounded-full',
                isTodayView && 'bg-blue-600 text-white shadow-md',
                !isTodayView && 'bg-white text-primary border border-primary'
              )}
            >
              Hoje
            </Button>
          </div>
        </div>
      </div>

      {aulas.length === 0 ? (
        <p className="text-gray-500 text-center py-12 text-lg bg-white rounded-xl shadow-lg">
          Nenhuma aula encontrada {isTodayView ? 'para hoje' : 'na lista geral'}.
        </p>
      ) : (
        <ul className="space-y-4">
          {aulas.map((a) => (

            <li
              key={a.id}
              className="p-6 bg-white rounded-xl shadow-lg flex flex-col transition hover:shadow-2xl border-l-4 border-blue-600"
            >
              <div className="flex justify-between items-stretch">

                <div className="flex-1 pr-6">
                  <p className=" flex justify-center items-center font-extrabold text-2xl text-gray-900 leading-snug">
                    {a.aluno.nome}
                  </p>

                  <p className="text-sm text-gray-600 mt-2">
                    Data: <strong className="text-gray-800">{formatarData(a.data)}</strong>
                    <span className="mx-3 text-gray-400">|</span>
                    Horas: <strong className="text-gray-800">{a.hora}</strong>
                  </p>
                  <p className="text-base text-gray-600 mt-1">
                    Tel: <strong className="text-gray-800">{a.aluno.telefone}</strong> |
                    CPF: <strong className="text-gray-800">{a.aluno.cpf}</strong>
                  </p>
                  {a.observacoes && a.observacoes.trim().length > 0 && (
                    <p className="text-base text-gray-600 mt-1">
                      CNH: <strong className="text-gray-800">{a.aluno.categoriaCnh}</strong> |
                      Obs: {a.observacoes}
                    </p>
                  )}
                </div>
                <div className="flex flex-col justify-between items-end min-w-[200px]">

                  <div className="flex items-start gap-4">

                    <div className="flex flex-col items-end">
                      <span className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-1">Status da Aula</span>
                      <StatusBadge status={a.status} />
                    </div>

                    <div className="flex flex-col items-end">
                      <span className="text-xs font-medium text-gray-500 uppercase tracking-widest mb-1">Pagamento</span>
                      <PaymentBadge isPaid={a.paga} />
                    </div>
                  </div>

                  {!isTodayView && (
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        onClick={() => handleEdit(a.id)}
                        title="Editar Aula"
                        className="p-2 rounded-full text-blue-600 hover:bg-blue-100 transition duration-150 shadow-md"
                      >
                        <FaPencilAlt className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleDelete(a.id)}
                        title="Excluir Aula"
                        className="p-2 rounded-full text-red-600 hover:bg-red-100 transition duration-150 shadow-md"
                      >
                        <FaTrashAlt className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
