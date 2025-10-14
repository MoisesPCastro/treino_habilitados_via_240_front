import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

import { api } from '../../lib/api'
import { Button, Input } from '../../components'
import type { IAlunos } from '../../utils/interfaces'
import type { TPagamentos } from '../../utils/types'
import { useAlert } from '../../context/useAlert'
import type { FormFields } from '../../utils/schema/aulaSchema'
import { pagamentoSchema } from '../../utils/schema/pagamentoSchema'

export default function CadastrarPagamento() {
  const navigate = useNavigate()
  const [students, setStudents] = useState<IAlunos[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { showAlert } = useAlert();

  const typePagamentos: TPagamentos[] = ['Credito', 'Debito', 'Pix', 'Avista'];

  const [searchParams] = useSearchParams()
  const alunoIdFromUrl = searchParams.get('alunoId') || ''

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    setValue,
    watch,
  } = useForm<FormFields>({
    resolver: zodResolver(pagamentoSchema),
    defaultValues: {
      alunoId: alunoIdFromUrl,
      valorTotal: 0,
      valorPago: 0,
      dataVencimento: '',
      dataValorPago: '',
      tipoPagamento: [],
      status: 'pendente',
    },
    mode: 'onBlur',
  })

  const selectedTipos = watch('tipoPagamento')

  // 🔹 Buscar alunos
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const { data } = await api.get<IAlunos[]>('/alunos')
        setStudents(data)
      } catch (error) {
        setSubmitError('Erro ao carregar alunos.')
      } finally {
        setIsLoading(false)
      }
    }
    fetchStudents()
  }, [])

  // 🔹 Submissão
  const onSubmit = async (data: FormFields) => {
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const payload = {
        ...data,
        tipoPagamento: data.tipoPagamento.join(','),
        dataValorPago: data.dataValorPago || null,
      }

      await api.post('/pagamentos', payload)
      showAlert('✅ Pagamento registrado com sucesso!', 'success')
      navigate('/pagamentos')
    } catch (error) {
      console.error(error)
      setSubmitError('Falha ao registrar pagamento. Tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return <div className="text-center mt-10 text-gray-600">Carregando alunos...</div>
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-xl">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <h1 className="text-2xl font-bold text-gray-800">💰 Registrar Pagamento</h1>
        <Button
          onClick={() => navigate('/pagamentos')}
          className="bg-gray-200 text-gray-700 hover:bg-gray-300"
        >
          Voltar
        </Button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Aluno */}
        <div>
          <label className="block font-medium text-gray-700 mb-1">Aluno*</label>
          <select
            {...register('alunoId')}
            disabled={!!alunoIdFromUrl}
            className={`w-full px-4 py-3 border rounded-lg ${errors.alunoId ? 'border-red-500' : 'border-gray-300'
              }`}
          >
            {!alunoIdFromUrl && <option value="">Selecione um aluno</option>}
            {students.map((aluno) => (
              <option key={aluno.id} value={aluno.id}>
                {aluno.nome}
              </option>
            ))}
          </select>
          {errors.alunoId && <p className="text-xs text-red-600">{errors.alunoId.message}</p>}
        </div>

        {/* Valor Total */}
        <div>
          <label className="block font-medium text-gray-700 mb-1">Valor Total (R$)*</label>
          <Input type="number" step="0.01" {...register('valorTotal')} />
          {errors.valorTotal && <p className="text-xs text-red-600">{errors.valorTotal.message}</p>}
        </div>

        {/* Valor Pago */}
        <div>
          <label className="block font-medium text-gray-700 mb-1">Valor Pago (R$)</label>
          <Input type="number" step="0.01" {...register('valorPago')} />
          {errors.valorPago && <p className="text-xs text-red-600">{errors.valorPago.message}</p>}
        </div>

        {/* Data de Vencimento */}
        <div>
          <label className="block font-medium text-gray-700 mb-1">Data de Vencimento*</label>
          <Input type="date" {...register('dataVencimento')} />
          {errors.dataVencimento && (
            <p className="text-xs text-red-600">{errors.dataVencimento.message}</p>
          )}
        </div>

        {/* ✅ Data do Pagamento */}
        <div>
          <label className="block font-medium text-gray-700 mb-1">Data do Pagamento</label>
          <Input type="date" {...register('dataValorPago')} />
        </div>

        {/* ✅ Tipos de Pagamento */}
        <div>
          <label className="block font-medium text-gray-700 mb-1">Tipo de Pagamento*</label>
          <div className="flex flex-wrap gap-3">
            {typePagamentos.map((tipo: TPagamentos) => (
              <label
                key={tipo}
                className={`flex items-center gap-2 border rounded-lg px-3 py-2 cursor-pointer transition ${selectedTipos.includes(tipo)
                  ? 'bg-blue-100 border-blue-500'
                  : 'border-gray-300 hover:border-blue-400'
                  }`}
              >
                <input
                  type="checkbox"
                  value={tipo}
                  checked={selectedTipos.includes(tipo)}
                  onChange={(e) => {
                    const value = e.target.value as FormFields['tipoPagamento'][number]

                    if (selectedTipos.includes(value)) {
                      setValue(
                        'tipoPagamento',
                        selectedTipos.filter((t) => t !== value)
                      )
                    } else {
                      setValue('tipoPagamento', [...selectedTipos, value])
                    }
                  }}
                />
                {tipo}
              </label>
            ))}
          </div>
          {errors.tipoPagamento && (
            <p className="mt-1 text-xs text-red-600">{errors.tipoPagamento.message}</p>
          )}
        </div>

        {/* Status */}
        <div>
          <label className="block font-medium text-gray-700 mb-1">Status*</label>
          <select
            {...register('status')}
            className={`w-full px-4 py-3 border rounded-lg ${errors.status ? 'border-red-500' : 'border-gray-300'
              }`}
          >
            <option value="pendente">Pendente</option>
            <option value="parcial">Parcial</option>
            <option value="quitado">Quitado</option>
          </select>
        </div>

        {submitError && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-3 rounded">
            {submitError}
          </div>
        )}

        <Button
          type="submit"
          disabled={isSubmitting || !isValid}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3"
        >
          {isSubmitting ? 'Salvando...' : 'Salvar Pagamento'}
        </Button>
      </form>
    </div>
  )
}
