import type { JSX } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Button } from '../components/Button'
import { diplomaSchema, type FormFieldsDiploma } from '../utils/schema/diplomas'
import jsPDF from 'jspdf'
import { useEffect } from 'react'
import logoPrincipal from '../assets/logoPrincipalRedondo.png';

const mockAlunoData = {
    nome: 'João da Silva',
    cpf: '123.456.789-00',
    curso: 'Habilitação Categoria B',
    dataFinalizacao: new Date().toISOString().slice(0, 10),
}

const mockDiretorData = 'Prof. Carlos Almeida (Diretor Geral)';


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
            curso: '',
            dataConclusao: mockAlunoData.dataFinalizacao,
            cargaHoraria: 45,
            nomeDiretor: mockDiretorData,
            textoHonra: 'Pelo seu excelente desempenho e dedicação durante o processo de formação.',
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
        const doc = new jsPDF({
            orientation: 'landscape',
            unit: 'mm',
            format: 'a4',
        });

        // Define as margens
        const marginLeft = 20;
        const width = 297;
        const height = 210;
        let y = 30;

        doc.addImage(logoPrincipal, 'PNG', 20, 15, 30, 30); doc.setFontSize(10);
        doc.text(formValues.logoUrl || 'LOGO AQUI', marginLeft, y - 10);

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(28);
        doc.text('CERTIFICADO DE CONCLUSÃO', width / 2, y, { align: 'center' });
        y += 20;

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(14);
        const corpoTexto = `Certificamos que, ${formValues.textoHonra || ''}, o(a) aluno(a) abaixo listado(a) concluiu com sucesso o curso de:`;
        doc.text(corpoTexto, width / 2, y, { align: 'center', maxWidth: 200 });
        y += 20;

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(20);
        doc.setTextColor(0, 102, 204);
        doc.text(formValues.curso.toUpperCase(), width / 2, y, { align: 'center' });
        doc.setTextColor(0, 0, 0);
        y += 15;

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(24);
        doc.text(formValues.nomeAluno.toUpperCase(), width / 2, y, { align: 'center' });
        y += 15;

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(12);
        const dataFormatada = new Date(formValues.dataConclusao).toLocaleDateString('pt-BR');
        const detalhes = `Com carga horária de ${formValues.cargaHoraria} horas, concluído em ${dataFormatada}.`;
        doc.text(detalhes, width / 2, y, { align: 'center' });
        y += 30;

        const signatureY = height - 40;
        const lineLength = 70;
        const middle = width / 2;

        doc.line(middle - 75, signatureY, middle - 75 + lineLength, signatureY);
        doc.setFontSize(10);
        doc.text(formValues.nomeDiretor, middle - 75 + lineLength / 2, signatureY + 5, { align: 'center' });
        doc.text('DIRETOR(A)', middle - 75 + lineLength / 2, signatureY + 10, { align: 'center' });

        doc.line(middle + 5, signatureY, middle + 5 + lineLength, signatureY);
        doc.text(formValues.nomeAluno, middle + 5 + lineLength / 2, signatureY + 5, { align: 'center' });
        doc.text('ALUNO(A)', middle + 5 + lineLength / 2, signatureY + 10, { align: 'center' });

        doc.save(`Diploma-${formValues.nomeAluno}.pdf`);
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

                        <p className="text-gray-500 text-xs">LOGO INCLUÍDA NO PDF</p>
                        <img src={logoPrincipal} alt="Logo da Autoescola" className="mx-auto h-20 w-20 mb-4" />

                        <h3 className="text-3xl font-bold mt-4">CERTIFICADO DE CONCLUSÃO</h3>

                        <p className="mt-6 text-sm">
                            Certificamos que, pelo seu excelente desempenho e dedicação, o(a) aluno(a) abaixo listado(a) concluiu com sucesso o curso de:
                        </p>

                        <h4 className="text-2xl font-bold mt-4 text-blue-800">{formValues.curso.toUpperCase()}</h4>

                        <h1 className="text-4xl font-extrabold mt-6">{formValues.nomeAluno.toUpperCase() || 'NOME DO ALUNO'}</h1>

                        <p className="mt-6 text-sm">
                            Com carga horária de **{formValues.cargaHoraria} horas**, concluído em **{new Date(formValues.dataConclusao).toLocaleDateString('pt-BR')}**.
                        </p>

                        <div className="mt-16 flex justify-around">
                            <div className="text-sm">
                                <hr className="w-48 border-t-2 border-black mx-auto mb-1" />
                                <p className="font-semibold">{formValues.nomeDiretor}</p>
                                <p>DIRETOR(A)</p>
                            </div>

                            <div className="text-sm">
                                <hr className="w-48 border-t-2 border-black mx-auto mb-1" />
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