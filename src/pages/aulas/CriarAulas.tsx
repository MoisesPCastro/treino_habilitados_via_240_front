import type { JSX } from 'react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';

import { APP_LABELS } from '../../constants/labels';
import { api } from '../../lib/api';
import { Button } from '../../components/Button';
import type { IAlunos } from '../../utils/interfaces';


// --- DEFINIÇÃO DE TIPOS E SCHEMA DE VALIDAÇÃO ---

const aulaSchema = z.object({
    // Mantendo o texto de erro original
    alunoId: z.string().min(1, 'Nome do aluno é obrigatório!'),
    data: z.string().min(1, 'Data é um campo obrigatorio'), // formato YYYY-MM-DD
    hora: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Formato de hora inválido (HH:MM)"),
    // CORREÇÃO ESSENCIAL: Garante que o valor passado para z.number() é sempre um número, 
    // resolvendo o erro de tipagem no zodResolver e handleSubmit.
    duracao: z.preprocess(
        (val) => {
            const num = Number(val);
            // Se o valor for falsy (null, undefined, string vazia do input) OU NaN, retorna o default 50.
            if (!val || isNaN(num) || (typeof val === 'string' && val.trim() === '')) {
                return 50;
            }
            return num;
        },
        z.number().int().min(50, "A duração mínima da aula é de 50 minutos.")
    ),
    status: z.enum(['agendada', 'concluida', 'cancelada']),
    paga: z.boolean(),
    observacoes: z.string().optional(),
});
// O .refine foi removido, pois a validação de min(50) agora está nativa no z.number() após o preprocess.

type FormFields = z.infer<typeof aulaSchema>;

// --- COMPONENTE PRINCIPAL ---

export default function CrearAulas(): JSX.Element {
    const navigate = useNavigate();
    const [students, setStudents] = useState<IAlunos[]>([]);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isStudentsLoading, setIsStudentsLoading] = useState(true);

    const { register, handleSubmit, formState: { errors, isValid } } = useForm<FormFields>({
        // ESTE PONTO AGORA DEVE ESTAR CORRETO, pois 'duracao' é firmemente 'number'
        resolver: zodResolver(aulaSchema),
        defaultValues: {
            // Mantemos 50 aqui para preencher visualmente o input
            data: '',
            duracao: 50,
            status: 'agendada',
            paga: false,
        },
        mode: 'onBlur'
    });

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const { data } = await api.get<IAlunos[]>('/alunos');
                setStudents(data);
            } catch (error) {
                console.error("Erro ao carregar lista de alunos:", error);
                setSubmitError("Não foi possível carregar a lista de alunos. Verifique o backend.");
                setStudents([]);
            } finally {
                setIsStudentsLoading(false);
            }
        };
        fetchStudents();
    }, []);

    const onSubmit = async (data: FormFields) => {
        setIsSubmitting(true);
        setSubmitError(null);

        // data.duracao agora é garantido como número (50 por default do Zod se vazio, ou o valor do usuário)
        const payload = {
            ...data,
            observacoes: data.observacoes || '',
        };

        try {
            await api.post('/aulas', payload);

            // Usando alert() temporariamente conforme estava
            alert('Aula cadastrada com sucesso!');
            navigate('/aulas', { replace: true });

        } catch (error) {
            console.error("Erro ao cadastrar aula:", error);
            setSubmitError("Falha ao salvar a aula. Verifique a conexão e tente novamente.");
        } finally {
            setIsSubmitting(false);
        }
    };

    // Adicionando o bloco de loading para melhorar a UX
    if (isStudentsLoading) {
        return (
            <div className="max-w-xl mx-auto p-4 text-center mt-10">
                <p className="text-gray-600">Carregando lista de alunos...</p>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto p-4">
            <div className="flex justify-between items-center mb-6 border-b pb-4">
                <h1 className="text-3xl font-bold text-gray-800">
                    ➕ Cadastrar Aula
                </h1>
                <Button onClick={() => navigate('/aulas')} className="bg-gray-200 text-gray-700 hover:bg-gray-300">
                    Voltar para Aulas
                </Button>
            </div>

            {/* ESTE PONTO AGORA DEVE ESTAR CORRETO, pois 'onSubmit' recebe o tipo FormFields */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white p-8 rounded-xl shadow-lg">

                {/* Campo Aluno ID (Select) */}
                <div>
                    <label htmlFor="alunoId" className="block text-sm font-medium text-gray-700 mb-1">
                        Nome Aluno*
                    </label>
                    <select
                        id="alunoId"
                        {...register('alunoId')}
                        disabled={students.length === 0}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-blue-500 focus:border-blue-500 transition ${errors.alunoId ? 'border-red-500' : 'border-gray-300'} ${students.length === 0 ? 'bg-gray-100' : ''}`}
                    >
                        <option value="">{students.length === 0 ? 'Nenhum aluno encontrado' : 'Selecione um Nome'}</option>
                        {students.map(student => (
                            <option key={student.id} value={student.id}>
                                {/* Retornando apenas o nome, como estava antes */}
                                {student.nome}
                            </option>
                        ))}
                    </select>
                    {errors.alunoId && <p className="mt-1 text-xs text-red-600">{errors.alunoId.message}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                    {/* Campo Data */}
                    <div>
                        <label htmlFor="data" className="block text-sm font-medium text-gray-700 mb-1">
                            Data*
                        </label>
                        <input
                            id="data"
                            type="date"
                            {...register('data')}
                            className={`w-full px-4 py-3 border rounded-lg focus:ring-blue-500 focus:border-blue-500 transition ${errors.data ? 'border-red-500' : 'border-gray-300'}`}
                        />
                        {errors.data && <p className="mt-1 text-xs text-red-600">{errors.data.message}</p>}
                    </div>

                    {/* Campo Hora */}
                    <div>
                        <label htmlFor="hora" className="block text-sm font-medium text-gray-700 mb-1">
                            Horas da Aula*
                        </label>
                        <input
                            id="hora"
                            type="time"
                            step="60"
                            {...register('hora')}
                            className={`w-full px-4 py-3 border rounded-lg focus:ring-blue-500 focus:border-blue-500 transition ${errors.hora ? 'border-red-500' : 'border-gray-300'}`}
                        />
                        {errors.hora && <p className="mt-1 text-xs text-red-600">{errors.hora.message}</p>}
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                    {/* Campo Duração (Opcional, com default 50) */}
                    <div>
                        <label htmlFor="duracao" className="block text-sm font-medium text-gray-700 mb-1">
                            Duração (min)
                        </label>
                        <input
                            id="duracao"
                            type="number"
                            {...register('duracao', { valueAsNumber: true })}
                            className={`w-full px-4 py-3 border rounded-lg focus:ring-blue-500 focus:border-blue-500 transition ${errors.duracao ? 'border-red-500' : 'border-gray-300'}`}
                        />
                        {errors.duracao && <p className="mt-1 text-xs text-red-600">{errors.duracao.message}</p>}
                    </div>

                    {/* Campo Status */}
                    <div>
                        <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
                            Status*
                        </label>
                        <select
                            id="status"
                            {...register('status')}
                            className={`w-full px-4 py-3 border rounded-lg focus:ring-blue-500 focus:border-blue-500 transition ${errors.status ? 'border-red-500' : 'border-gray-300'}`}
                        >
                            <option value="agendada">Agendada</option>
                            <option value="concluida">Concluída</option>
                            <option value="cancelada">Cancelada</option>
                        </select>
                        {errors.status && <p className="mt-1 text-xs text-red-600">{errors.status.message}</p>}
                    </div>

                    {/* Checkbox Paga */}
                    <div className="flex items-center pt-6">
                        <input
                            id="paga"
                            type="checkbox"
                            {...register('paga')}
                            className="h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        />
                        <label htmlFor="paga" className="ml-2 block text-sm font-medium text-gray-700">
                            Aula paga?
                        </label>
                    </div>
                </div>


                {/* Campo Observações */}
                <div>
                    <label htmlFor="observacoes" className="block text-sm font-medium text-gray-700 mb-1">
                        Observações
                    </label>
                    <textarea
                        id="observacoes"
                        rows={3}
                        {...register('observacoes')}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-blue-500 focus:border-blue-500 transition ${errors.observacoes ? 'border-red-500' : 'border-gray-300'}`}
                    />
                    {errors.observacoes && <p className="mt-1 text-xs text-red-600">{errors.observacoes.message}</p>}
                </div>

                {/* Erro de Submissão Geral */}
                {submitError && (
                    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-3 rounded" role="alert">
                        <p className="font-bold">{APP_LABELS.STATUS_ERROR}</p>
                        <p>{submitError}</p>
                    </div>
                )}

                {/* Botão de Submissão */}
                <Button
                    type="submit"
                    disabled={isSubmitting || !isValid}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3"
                >
                    {/* Retornando os labels originais */}
                    {isSubmitting ? 'Salvando...' : 'Cadastrar Aula'}
                </Button>
            </form>
        </div>
    );
}
