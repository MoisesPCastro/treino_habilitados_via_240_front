import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate, useSearchParams } from 'react-router-dom'

import { api } from '../../lib/api'
import { Button, Input } from '../../components'
import { alunoSchema, type FormFieldsAluno } from '../../utils/schema/alunoSchema'
import { useAlert } from '../../context/useAlert'
import { cn } from '../../utils/cn'

export default function FormAluno() {

  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const id = searchParams.get('id')
  const isEditing = !!id

  const { showAlert } = useAlert()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<FormFieldsAluno>({
    resolver: zodResolver(alunoSchema),
    mode: 'onBlur',
    defaultValues: {
      nome: '',
      cpf: '',
      endereco: '',
      numeroCarteiraHabilitacao: '',
      categoriaCnh: '',
      telefone: '',
      email: '',
      totalAulas: 1,
      aulasConcluidas: 0,
      possuiPendencia: false,
      status: 'ativo',
    },
  })

  useEffect(() => {
    if (id) {
      setLoading(true)
      api
        .get(`/alunos/${id}`)
        .then(res => {
          reset(res.data)
        })
        .catch(err => console.error('Erro ao carregar aluno:', err))
        .finally(() => setLoading(false))
    }
  }, [id, reset])

  const onSubmit = async (data: FormFieldsAluno) => {
    try {
      if (isEditing) {
        await api.patch(`/alunos/${id}`, data)
        showAlert('Aluno atualizado com sucesso!', 'success')
        navigate('/alunos')
      } else {
        const res = await api.post('/alunos', data)
        showAlert('Aluno cadastrado com sucesso!', 'success')
        navigate(`/criar/aulas?alunoId=${res.data.id}`)
      }
    } catch (error) {
      console.error('Erro ao salvar aluno:', error)
      showAlert('Erro ao salvar alterações.', 'error')
    }
  }

  if (loading) return <p className="text-gray-600">Carregando dados do aluno...</p>

  return (
    <div className="max-w-5xl mx-auto p-4">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <h1 className="text-3xl font-bold text-gray-800">
          {isEditing ? '✏️ Editar Aluno' : '👨‍🎓 Cadastrar Aluno'}
        </h1>
        <Button
          onClick={() => navigate('/alunos')}
          className="bg-gray-200 text-gray-700 hover:bg-gray-300"
        >
          Voltar
        </Button>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 bg-white p-8 rounded-xl shadow-lg"
      >
        <div>
          <label className="block mb-1">Nome*</label>
          <Input
            {...register('nome')}
            className={cn(
              'w-full border rounded-lg px-4 py-3',
              errors.nome ? 'border-red-500' : 'border-gray-300'
            )}
          />
          {errors.nome && <p className="mt-1 text-xs text-red-600">{errors.nome.message}</p>}
        </div>

        <div>
          <label className="block mb-1">CPF*</label>
          <Input
            {...register('cpf')}
            maxLength={11}
            className={cn(
              'w-full border rounded-lg px-4 py-3',
              errors.cpf ? 'border-red-500' : 'border-gray-300'
            )}
          />
          {errors.cpf && <p className="mt-1 text-xs text-red-600">{errors.cpf.message}</p>}
        </div>

        <div>
          <label className="block mb-1">Endereço*</label>
          <Input
            {...register('endereco')}
            className={cn(
              'w-full border rounded-lg px-4 py-3',
              errors.endereco ? 'border-red-500' : 'border-gray-300'
            )}
          />
          {errors.endereco && <p className="mt-1 text-xs text-red-600">{errors.endereco.message}</p>}
        </div>

        <div>
          <label className="block mb-1">Número da Carteira de Habilitação</label>
          <Input
            {...register('numeroCarteiraHabilitacao')}
            className="w-full border rounded-lg px-4 py-3 border-gray-300"
          />
        </div>

        <div>
          <label className="block mb-1">Categoria CNH*</label>
          <select
            {...register('categoriaCnh')}
            className={cn(
              'w-full border rounded-lg px-4 py-3',
              errors.categoriaCnh ? 'border-red-500' : 'border-gray-300'
            )}
          >
            <option value="">Selecione</option>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
          </select>
          {errors.categoriaCnh && (
            <p className="text-xs text-red-600">{errors.categoriaCnh.message}</p>
          )}
        </div>

        <div>
          <label className="block mb-1">Telefone*</label>
          <Input
            {...register('telefone')}
            className={cn(
              'w-full border rounded-lg px-4 py-3',
              errors.telefone ? 'border-red-500' : 'border-gray-300'
            )}
          />
          {errors.telefone && <p className="text-xs text-red-600">{errors.telefone.message}</p>}
        </div>

        <div>
          <label className="block mb-1">Email (opcional)</label>
          <Input
            type="email"
            {...register('email')}
            className="w-full border rounded-lg px-4 py-3 border-gray-300"
          />
          {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label>Total de aulas</label>
            <Input
              type="number"
              {...register('totalAulas', { valueAsNumber: true })}
              className="w-full border rounded-lg px-4 py-3 border-gray-300"
            />
          </div>
          <div>
            <label>Aulas concluídas</label>
            <Input
              type="number"
              {...register('aulasConcluidas', { valueAsNumber: true })}
              className="w-full border rounded-lg px-4 py-3 border-gray-300"
            />
          </div>
        </div>

        <div className="flex items-center w-fit flex-nowrap">
          <Input
            id="possuiPendencia"
            type="checkbox"
            {...register('possuiPendencia')}
            className="h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <label htmlFor="possuiPendencia" className="ml-2 text-sm text-gray-700 whitespace-nowrap">
            Possui pendência?
          </label>
        </div>

        <Button
          type="submit"
          disabled={!isValid}
          className={cn(
            'w-full font-semibold py-3 text-white',
            !isValid ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
          )}
        >
          {isEditing ? 'Salvar Alterações' : 'Cadastrar Aluno'}
        </Button>
      </form>
    </div>
  )
}
