import type { JSX } from 'react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import { Button } from '../../components/Button'
import { APP_LABELS } from '../../constants/labels'
import type { IAula } from '../../utils/interfaces'
import type { TAulaStatus } from '../../utils/types'
import { formatarData } from '../../utils/date/formatDate'
import { api } from '../../lib/api'



const mockAulas: IAula[] = [
  {
    id: '1',
    alunoId: 'abc-1',
    data: '2025-10-10T08:00:00.000Z',
    hora: '08:00',
    duracao: 55,
    status: 'agendada',
    paga: false,
    observacoes: 'Primeira aula do dia',
    createdAt: '2025-10-09T10:00:00.000Z',
    updatedAt: '2025-10-09T10:00:00.000Z',
    aluno: { nome: 'Maria Silva', categoriaCnh: 'B', telefone: '(99) 99999-0000' }
  },
  {
    id: '2',
    alunoId: 'abc-2',
    data: '2025-10-10T10:00:00.000Z',
    hora: '10:00',
    duracao: 55,
    status: 'concluida',
    paga: true,
    observacoes: 'Aula finalizada com sucesso',
    createdAt: '2025-10-09T10:00:00.000Z',
    updatedAt: '2025-10-09T10:00:00.000Z',
    aluno: { nome: 'João Ferreira', categoriaCnh: 'D', telefone: '(99) 99999-1111' }
  },
  {
    id: '3',
    alunoId: 'abc-3',
    data: '2025-10-11T14:30:00.000Z',
    hora: '14:30',
    duracao: 55,
    status: 'cancelada',
    paga: false,
    observacoes: 'Aluno cancelou em cima da hora',
    createdAt: '2025-10-09T10:00:00.000Z',
    updatedAt: '2025-10-09T10:00:00.000Z',
    aluno: { nome: 'Ana Costa', categoriaCnh: 'B', telefone: '(99) 99999-2222' }
  },
];

const mockApiCall = (route: string): Promise<IAula[]> => {

  if (route === '/aulas/hoje') {

    return new Promise(resolve => setTimeout(() =>
      resolve(mockAulas.filter(a => a.data.startsWith('2025-10-10') && a.status !== 'cancelada')),
      500));
  }

  return new Promise(resolve => setTimeout(() => resolve(mockAulas), 500));
}



export default function AulasHoje(): JSX.Element {
  const [aulas, setAulas] = useState<IAula[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isTodayView, setIsTodayView] = useState(true);

  const apiRoute = isTodayView ? '/aulas/hoje' : '/aulas';


  const fetchAulas = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get<IAula[]>(apiRoute);
      const resData = res.data;

      const sortedAulas = resData.sort((a, b) => a.data.localeCompare(b.data) || a.hora.localeCompare(b.hora));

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

  if (loading) return <p className="text-center mt-10 text-gray-600">{APP_LABELS.STATUS_LOADING}</p>
  if (error) return <p className="text-center text-red-600 mt-10">{error}</p>

  const title = isTodayView ? APP_LABELS.AULAS_HOJE : APP_LABELS.AULAS;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <h1 className="text-3xl font-bold text-gray-800">
          <span className="mr-2">📅</span> {title}
        </h1>

        <div className="space-x-4">
          <Button
            onClick={() => setIsTodayView(false)}
            disabled={!isTodayView}
            className={`text-sm font-semibold transition ${isTodayView ? 'bg-gray-200 text-gray-700 hover:bg-gray-300' : 'bg-blue-600 text-white shadow-md'
              }`}
          >
            Todas as Aulas
          </Button>
          <Button
            onClick={() => setIsTodayView(true)}
            disabled={isTodayView}
            className={`text-sm font-semibold transition ${!isTodayView ? 'bg-gray-200 text-gray-700 hover:bg-gray-300' : 'bg-blue-600 text-white shadow-md'
              }`}
          >
            {APP_LABELS.AULAS_HOJE}
          </Button>
          <Link to="/crear/aulas" className="inline-block">
            <Button className="bg-green-700 text-white hover:bg-green-700 shadow-md">
              + Nova Aula
            </Button>
          </Link>
        </div>
      </div>

      {aulas.length === 0 ? (
        <p className="text-gray-500 text-center py-12 text-lg">
          Nenhuma aula encontrada {isTodayView ? 'para hoje' : 'na lista geral'}.
        </p>
      ) : (
        <ul className="space-y-4">
          {aulas.map((a) => (
            <li
              key={a.id}
              className="p-6 bg-white rounded-xl shadow-lg flex flex-col md:flex-row md:justify-between md:items-center transition hover:shadow-xl border-l-4 border-blue-500"
            >

              <div className="flex flex-col mb-3 md:mb-0">
                <p className="font-extrabold text-xl text-gray-900 leading-snug">
                  {a.hora} — {a.aluno.nome}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  Data: **{formatarData(a.data)}**
                </p>
                <p className="text-base text-gray-500 mt-1">
                  CNH: **{a.aluno.categoriaCnh}** | {a.aluno.telefone}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 text-sm font-semibold">
                <StatusBadge status={a.status} />

                <PaymentBadge isPaid={a.paga} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

interface StatusBadgeProps {
  status: TAulaStatus;
}

const StatusBadge = ({ status }: StatusBadgeProps): JSX.Element => {
  const statusMap: Record<TAulaStatus, { label: string, classes: string }> = {
    'concluida': { label: 'Concluída', classes: 'bg-green-100 text-green-800' },
    'agendada': { label: 'Agendada', classes: 'bg-blue-100 text-blue-800' },
    'cancelada': { label: 'Cancelada', classes: 'bg-gray-200 text-gray-600' },
  };

  const { label, classes } = statusMap[status];

  return (
    <span className={`px-4 py-1.5 rounded-full uppercase ${classes}`}>
      {label}
    </span>
  );
}

interface PaymentBadgeProps {
  isPaid: boolean;
}

const PaymentBadge = ({ isPaid }: PaymentBadgeProps): JSX.Element => {
  const classes = isPaid
    ? 'bg-green-600 text-white'
    : 'bg-red-600 text-white';

  return (
    <span className={`px-4 py-1.5 rounded-full uppercase ${classes}`}>
      {isPaid ? 'Pago' : 'Pendente'}
    </span>
  );
}
