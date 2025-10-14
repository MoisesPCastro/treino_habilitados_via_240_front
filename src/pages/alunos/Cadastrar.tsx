import type { JSX } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { api } from '../../lib/api'
import { Button } from '../../components/Button'
import { APP_LABELS } from '../../constants/labels'
import { alunoSchema, type FormFieldsAluno } from '../../utils/schema/alunoSchema'
import { cn } from '../../utils/cn'
import { Input } from '../../components'
import { useAlert } from '../../context/useAlert'

export default function CriarAlunos(): JSX.Element {
    const navigate = useNavigate()
    const [submitError, setSubmitError] = useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const { showAlert } = useAlert();

    const {
        register,
        handleSubmit,
        formState: { errors, isValid },
    } = useForm<FormFieldsAluno>({
        resolver: zodResolver(alunoSchema),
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
        mode: 'onBlur',
    })

    const onSubmit = async (data: FormFieldsAluno) => {
        setIsSubmitting(true)
        setSubmitError(null)

        try {
            const response = await api.post('/alunos', data)
            const alunoId = response.data.id

            if (!alunoId) throw new Error('ID do aluno não retornado pela API.')

            showAlert('Aluno cadastrado com sucesso!', 'success')
            navigate(`/criar/aulas?alunoId=${alunoId}`, { replace: true })
        } catch (error) {
            console.error('Erro ao cadastrar aluno:', error)
            setSubmitError('Falha ao salvar o aluno. Verifique a conexão e tente novamente.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="max-w-5xl mx-auto p-4">
            <div className="flex justify-between items-center mb-6 border-b pb-4">
                <h1 className="text-3xl font-bold text-gray-800">👨‍🎓 Cadastrar Aluno</h1>
                <Button onClick={() => navigate('/alunos')} className="bg-gray-200 text-gray-700 hover:bg-gray-300">
                    Voltar
                </Button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white p-8 rounded-xl shadow-lg">

                {/* Nome */}
                <div>
                    <label className="block mb-1">Nome*</label>
                    <Input {...register('nome')} className={`w-full border rounded-lg px-4 py-3 ${errors.nome ? 'border-red-500' : 'border-gray-300'}`} />
                    {errors.nome && <p className="mt-1 text-xs text-red-600">{errors.nome.message}</p>}
                </div>

                {/* CPF */}
                <div>
                    <label className="block mb-1">CPF*</label>
                    <Input {...register('cpf')} maxLength={11} className={`w-full border rounded-lg px-4 py-3 ${errors.cpf ? 'border-red-500' : 'border-gray-300'}`} />
                    {errors.cpf && <p className="mt-1 text-xs text-red-600">{errors.cpf.message}</p>}
                </div>

                {/* Endereço */}
                <div>
                    <label className="block mb-1">Endereço*</label>
                    <Input {...register('endereco')} className={`w-full border rounded-lg px-4 py-3 ${errors.endereco ? 'border-red-500' : 'border-gray-300'}`} />
                    {errors.endereco && <p className="mt-1 text-xs text-red-600">{errors.endereco.message}</p>}
                </div>

                {/* Nº Carteira de Habilitação */}
                <div>
                    <label className="block mb-1">Número da Carteira de Habilitação</label>
                    <Input {...register('numeroCarteiraHabilitacao')} className="w-full border rounded-lg px-4 py-3 border-gray-300" />
                </div>

                {/* Categoria CNH */}
                <div>
                    <label className="block mb-1">Categoria CNH*</label>
                    <select {...register('categoriaCnh')} className={`w-full border rounded-lg px-4 py-3 ${errors.categoriaCnh ? 'border-red-500' : 'border-gray-300'}`}>
                        <option value="">Selecione</option>
                        <option value="A">A</option>
                        <option value="B">B</option>
                        <option value="C">C</option>
                        <option value="D">D</option>
                        <option value="E">E</option>
                    </select>
                    {errors.categoriaCnh && <p className="text-xs text-red-600">{errors.categoriaCnh.message}</p>}
                </div>

                {/* Telefone */}
                <div>
                    <label className="block mb-1">Telefone*</label>
                    <Input {...register('telefone')} className={`w-full border rounded-lg px-4 py-3 ${errors.telefone ? 'border-red-500' : 'border-gray-300'}`} />
                    {errors.telefone && <p className="text-xs text-red-600">{errors.telefone.message}</p>}
                </div>

                {/* Email */}
                <div>
                    <label className="block mb-1">Email (opcional)</label>
                    <Input type="email" {...register('email')} className="w-full border rounded-lg px-4 py-3 border-gray-300" />
                    {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
                </div>

                {/* Aulas */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label>Total de aulas</label>
                        <Input type="number" {...register('totalAulas', { valueAsNumber: true })} className="w-full border rounded-lg px-4 py-3 border-gray-300" />
                    </div>
                    <div>
                        <label>Aulas concluídas</label>
                        <Input type="number" {...register('aulasConcluidas', { valueAsNumber: true })} className="w-full border rounded-lg px-4 py-3 border-gray-300" />
                    </div>
                </div>

                {/* Pendência */}
                <div className="flex items-center">
                    <Input id="possuiPendencia" type="checkbox" {...register('possuiPendencia')} className="h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500" />
                    <label htmlFor="possuiPendencia" className="ml-2 text-sm text-gray-700">Possui pendência?</label>
                </div>

                {submitError && (
                    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-3 rounded">
                        <p className="font-bold">{APP_LABELS.STATUS_ERROR}</p>
                        <p>{submitError}</p>
                    </div>
                )}

                <Button
                    type="submit"
                    disabled={isSubmitting || !isValid}
                    className={cn(
                        'w-full font-semibold py-3 text-white',
                        isSubmitting || !isValid
                            ? 'bg-gray-400 text-gray-700 cursor-not-allowed'
                            : 'bg-blue-600 hover:bg-blue-700'
                    )}
                >
                    {isSubmitting ? 'Salvando...' : 'Cadastrar Aluno'}
                </Button>

            </form>
        </div>
    )
}