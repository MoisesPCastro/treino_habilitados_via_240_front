import { useEffect } from 'react'
import type { JSX } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Button } from '../components/Button'
import { diplomaSchema, type FormFieldsDiploma } from '../utils/schema/diplomas'
import logoPrincipal from '../assets/logoPrincipalRedondo.png';
import { APP_LABELS } from '../constants/labels'
import { gerarDiplomaPdf } from '../components/pdf/gerarDiplomaPdf'

const mockAlunoData = {
    nome: 'João da Silva',
    cpf: '123.456.789-00',
    curso: 'Habilitação Categoria D',
    dataFinalizacao: new Date().toISOString().slice(0, 10),
}

const mockDiretorData = 'José Francisco Globo';
const mockInstrutorData = 'Instrutor. Getulio Vargas';

export default function GerarDiploma(): JSX.Element {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const alunoId = searchParams.get('alunoId');

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors, isValid },
    } = useForm<FormFieldsDiploma>({
        resolver: zodResolver(diplomaSchema),
        defaultValues: {
            nomeAluno: '',
            curso: mockAlunoData.curso,
            dataConclusao: mockAlunoData.dataFinalizacao,
            cargaHoraria: 45,
            nomeDiretor: mockDiretorData,
            textoHonra: APP_LABELS.TEXTO_CERTIFICADO_PADRAO,
        },
        mode: 'onBlur',
    });

    const formValues = watch();

    useEffect(() => {
        if (alunoId) {
            setValue('nomeAluno', mockAlunoData.nome);
            setValue('curso', mockAlunoData.curso);
        }
    }, [alunoId, setValue]);

    const handleGeneratePdf = () => {
        const dataParaPdf = {
            ...formValues,
            textoHonra: formValues.textoHonra ?? '',
            cargaHoraria: formValues.cargaHoraria ?? 0,
        };

        gerarDiplomaPdf(dataParaPdf as FormFieldsDiploma, logoPrincipal);
    }

    return (
        <div className="max-w-7xl mx-auto p-4">
            <div className="flex justify-between items-center mb-6 border-b pb-4">
                <h1 className="text-3xl font-bold text-gray-800">📜 Gerar Diploma</h1>
                <Button onClick={() => navigate(-1)} className="bg-gray-200 text-gray-700 hover:bg-gray-300">
                    Voltar
                </Button>
            </div>

            <form onSubmit={handleSubmit(handleGeneratePdf)} className="grid grid-cols-1 md:grid-cols-3 gap-8">

                <div className="md:col-span-1 space-y-4 bg-gray-50 p-6 rounded-xl shadow">
                    <h2 className="text-xl font-semibold mb-4">Dados do Diploma</h2>
                    <div>
                        <label className="block mb-1">Nome do Aluno*</label>
                        <input {...register('nomeAluno')} className={`w-full border rounded p-2 ${errors.nomeAluno ? 'border-red-500' : 'border-gray-300'}`} />
                        {errors.nomeAluno && <p className="text-xs text-red-600">{errors.nomeAluno.message}</p>}
                    </div>

                    <div>
                        <label className="block mb-1">Curso*</label>
                        <input {...register('curso')} className={`w-full border rounded p-2 ${errors.curso ? 'border-red-500' : 'border-gray-300'}`} />
                        {errors.curso && <p className="text-xs text-red-600">{errors.curso.message}</p>}
                    </div>

                    <div>
                        <label className="block mb-1">Data de Conclusão*</label>
                        <input type="date" {...register('dataConclusao')} className={`w-full border rounded p-2 ${errors.dataConclusao ? 'border-red-500' : 'border-gray-300'}`} />
                        {errors.dataConclusao && <p className="text-xs text-red-600">{errors.dataConclusao.message}</p>}
                    </div>

                    <div>
                        <label className="block mb-1">Carga Horária (h)*</label>
                        <input type="number" {...register('cargaHoraria', { valueAsNumber: true })} className={`w-full border rounded p-2 ${errors.cargaHoraria ? 'border-red-500' : 'border-gray-300'}`} />
                        {errors.cargaHoraria && <p className="text-xs text-red-600">{errors.cargaHoraria.message}</p>}
                    </div>

                    <div>
                        <label className="block mb-1">Nome do Diretor*</label>
                        <input {...register('nomeDiretor')} className={`w-full border rounded p-2 ${errors.nomeDiretor ? 'border-red-500' : 'border-gray-300'}`} />
                        {errors.nomeDiretor && <p className="text-xs text-red-600">{errors.nomeDiretor.message}</p>}
                    </div>


                    <Button
                        type="submit"
                        disabled={!isValid}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 mt-4"
                    >
                        Gerar e Baixar PDF
                    </Button>
                </div>

                <div className="md:col-span-2 bg-white p-8 rounded-xl shadow-inner border border-gray-200">
                    <h2 className="text-xl font-semibold mb-4 text-center">Pré-visualização do Diploma</h2>
                    <div className="border-4 border-blue-900 p-8 min-h-[400px] text-center">

                        <img src={logoPrincipal} alt="Logo da Autoescola" className="mx-auto h-20 w-20 mb-4" />

                        <h3 className="text-3xl font-bold mt-4">CERTIFICADO DE CONCLUSÃO</h3>

                        <p className="mt-6 text-sm mx-auto max-w-lg">
                            {APP_LABELS.TEXTO_CERTIFICADO_PADRAO}
                        </p>

                        <h4 className="text-2xl font-bold mt-4 text-blue-800">{formValues.curso.toUpperCase()}</h4>

                        <h1 className="text-4xl font-extrabold mt-6">{formValues.nomeAluno.toUpperCase() || 'NOME DO ALUNO'}</h1>

                        <p className="mt-6 text-sm">
                            Com carga horária de **{formValues.cargaHoraria} horas**, concluído em **{new Date(formValues.dataConclusao).toLocaleDateString('pt-BR')}**.
                        </p>

                        <div className="mt-16 flex justify-between px-4">
                            <div className="text-sm w-1/3">
                                <hr className="w-40 border-t-2 border-black mx-auto mb-1" />
                                <p className="font-semibold">{formValues.nomeDiretor}</p>
                                <p>DIRETOR(A)</p>
                            </div>

                            <div className="text-sm w-1/3">
                                <hr className="w-40 border-t-2 border-black mx-auto mb-1" />
                                <p className="font-semibold">{mockInstrutorData}</p>
                                <p>INSTRUTOR RESPONSÁVEL</p>
                            </div>

                            <div className="text-sm w-1/3">
                                <hr className="w-40 border-t-2 border-black mx-auto mb-1" />
                                <p className="font-semibold">{formValues.nomeAluno}</p>
                                <p>ALUNO(A)</p>
                            </div>
                        </div>

                    </div>
                </div>
            </form>
        </div>
    );
}