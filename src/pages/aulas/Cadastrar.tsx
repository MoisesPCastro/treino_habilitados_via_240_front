import type { JSX } from 'react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { APP_LABELS } from '../../constants/labels';
import { api } from '../../lib/api';
import { Button } from '../../components/Button';
import type { IAlunos, IAula } from '../../utils/interfaces';
import { useAlert } from '../../context/useAlert';
import { aulaSchema, type FormFields } from '../../utils/schema/aulaSchema';

export default function CrearAulas(): JSX.Element {
  const navigate = useNavigate();
  const { showAlert } = useAlert();

  const [searchParams] = useSearchParams();
  const id = searchParams.get('id');
  const alunoIdFromUrl = searchParams.get('alunoId') || ''

  const isEditing = Boolean(id);

  const [students, setStudents] = useState<IAlunos[]>([]);
  const [isStudentsLoading, setIsStudentsLoading] = useState(true);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [datas, setDatas] = useState<string[]>(['']);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<FormFields>({
    resolver: zodResolver(aulaSchema),
    mode: 'onBlur',
    defaultValues: {
      alunoId: alunoIdFromUrl || '',
      duracao: 50,
      status: 'agendada',
      paga: false,
      observacoes: '',
    },
  });

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const { data } = await api.get<IAlunos[]>('/alunos');
        setStudents(data);
      } catch (error) {
        console.error('Erro ao carregar lista de alunos:', error);
        setSubmitError('Não foi possível carregar a lista de alunos.');
        setStudents([]);
      } finally {
        setIsStudentsLoading(false);
      }
    };
    fetchStudents();
  }, []);

  useEffect(() => {
    if (!id) return;
    (async () => {
      try {
        const { data } = await api.get<IAula>(`/aulas/${id}`);
        reset({
          alunoId: data.alunoId,
          hora: data.hora,
          duracao: data.duracao,
          status: data.status as FormFields['status'],
          paga: data.paga,
          observacoes: data.observacoes || '',
        });
        const isoDate = new Date(data.data).toISOString().slice(0, 10);
        setDatas([isoDate]);
      } catch (e) {
        console.error('Erro ao carregar aula:', e);
        setSubmitError('Não foi possível carregar a aula para edição.');
      }
    })();
  }, [id, reset]);

  function handleAddDate() {
    if (isEditing) return;
    setDatas(prev => [...prev, '']);
  }
  function handleChangeDate(index: number, value: string) {
    setDatas(prev => prev.map((d, i) => (i === index ? value : d)));
  }
  function handleRemoveDate(index: number) {
    if (isEditing) return;
    setDatas(prev => prev.filter((_, i) => i !== index));
  }

  const onSubmit = async (form: FormFields) => {
    setIsSubmitting(true);

    try {
      if (isEditing && id) {
        const payload = {
          ...form,
          data: datas[0],
        };
        await api.patch(`/aulas/${id}`, payload);
        showAlert('Aula atualizada com sucesso!', 'success');
      } else {
        const aulas = datas.map(date => ({
          ...form,
          data: date,
          observacoes: form.observacoes || '',
        }));
        await api.post('/aulas', aulas);
        showAlert(`${aulas.length} aula(s) cadastrada(s) com sucesso!`, 'success');
        if (alunoIdFromUrl) {
          navigate(`/criar/pagamentos?alunoId=${form.alunoId}`);
          return;
        }
      }
      navigate('/aulas');
    } catch (error) {
      console.error('Erro ao salvar aula(s):', error);
      setSubmitError('Falha ao salvar. Verifique os dados e tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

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
          {isEditing ? '✏️ Editar Aula' : '➕ Cadastrar Aula'}
        </h1>
        <Button onClick={() => navigate('/aulas')} className="bg-gray-200 text-gray-700 hover:bg-gray-300">
          Voltar para Aulas
        </Button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 bg-white p-8 rounded-xl shadow-lg">
        <div>
          <label className="block mb-1">Nome Aluno*</label>
          <select
            {...register('alunoId')}
            disabled={isEditing || students.length === 0 || !!alunoIdFromUrl}
            className={`w-full border rounded-lg px-4 py-3 ${errors.alunoId ? 'border-red-500' : 'border-gray-300'}`}
          >
            {!isEditing && !alunoIdFromUrl && (
              <option value="">
                {students.length === 0 ? 'Nenhum aluno encontrado' : 'Selecione um Nome'}
              </option>
            )}
            {students.map(student => (
              <option key={student.id} value={student.id}>
                {student.nome}
              </option>
            ))}
          </select>
          {errors.alunoId && <p className="mt-1 text-xs text-red-600">{errors.alunoId.message}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {isEditing ? 'Data da aula*' : 'Datas das aulas*'}
            </label>

            {datas.map((data, index) => (
              <div key={index} className="flex items-center gap-2 mb-2">
                <input
                  type="date"
                  value={data}
                  onChange={(e) => handleChangeDate(index, e.target.value)}
                  className="flex-1 px-4 py-3 border rounded-lg border-gray-300 focus:ring-blue-500"
                />
                {!isEditing && datas.length > 1 && (
                  <Button
                    type="button"
                    onClick={() => handleRemoveDate(index)}
                    className="text-red-500 text-sm"
                  >
                    Remover
                  </Button>
                )}
              </div>
            ))}

            {!isEditing && (
              <Button type="button" onClick={handleAddDate} className="text-blue-600 text-sm mt-2">
                + Adicionar nova data
              </Button>
            )}
          </div>

          <div>
            <label htmlFor="hora" className="block text-sm font-medium text-gray-700 mb-1">
              Horário da Aula*
            </label>
            <input
              id="hora"
              type="time"
              step="60"
              {...register('hora')}
              className={`w-full px-4 py-3 border rounded-lg ${errors.hora ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.hora && <p className="mt-1 text-xs text-red-600">{errors.hora.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label htmlFor="duracao" className="block text-sm font-medium text-gray-700 mb-1">
              Duração (min)
            </label>
            <input
              id="duracao"
              type="number"
              {...register('duracao', { valueAsNumber: true })}
              className={`w-full px-4 py-3 border rounded-lg ${errors.duracao ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.duracao && <p className="mt-1 text-xs text-red-600">{errors.duracao.message}</p>}
          </div>

          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
              Status*
            </label>
            <select
              id="status"
              {...register('status')}
              className={`w-full px-4 py-3 border rounded-lg ${errors.status ? 'border-red-500' : 'border-gray-300'}`}
            >
              <option value="agendada">Agendada</option>
              <option value="concluida">Concluída</option>
              <option value="cancelada">Cancelada</option>
            </select>
            {errors.status && <p className="mt-1 text-xs text-red-600">{errors.status.message}</p>}
          </div>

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

        <div>
          <label htmlFor="observacoes" className="block text-sm font-medium text-gray-700 mb-1">
            Observações
          </label>
          <textarea
            id="observacoes"
            rows={3}
            {...register('observacoes')}
            className={`w-full px-4 py-3 border rounded-lg ${errors.observacoes ? 'border-red-500' : 'border-gray-300'}`}
          />
          {errors.observacoes && <p className="mt-1 text-xs text-red-600">{errors.observacoes.message}</p>}
        </div>

        {submitError && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-3 rounded" role="alert">
            <p className="font-bold">{APP_LABELS.STATUS_ERROR}</p>
            <p>{submitError}</p>
          </div>
        )}

        <Button
          type="submit"
          disabled={isSubmitting || !isValid}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3"
        >
          {isSubmitting ? 'Salvando...' : isEditing ? 'Salvar Alterações' : 'Cadastrar Aula'}
        </Button>
      </form>
    </div>
  );
}
