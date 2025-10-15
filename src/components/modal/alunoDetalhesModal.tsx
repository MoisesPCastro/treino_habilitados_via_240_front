import { useEffect, useState, type JSX } from 'react';
import { FaTimes } from 'react-icons/fa';

import { api } from '../../lib/api';
import { GerarPdfInfoAluno } from '../pdf/infoAlunoPdf';
import type { TAluno, TPagamentos } from '../../utils/types';

type TPropsAlunosModal = {
    idUser: string
    onClose: () => void
}

interface IAlunoDetalhes {
    aluno: TAluno;
    aulas: { lista: any[]; totalAulas: number; aulasConcluidas: number };
    pagamentos: TPagamentos[];
}


export default function AlunoDetalhesModal({ idUser, onClose }: TPropsAlunosModal): JSX.Element {
    const [modalData, setModalData] = useState<IAlunoDetalhes | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [isModalOpen, setIsModalOpen] = useState(false)

    useEffect(() => {
        async function handleOpenModal() {
            setIsLoading(true);
            try {
                const { data } = await api.get(`/alunos/${idUser}/detalhes`)
                setModalData(data)
                setIsModalOpen(true)
            } catch (err) {
                console.error('Erro ao carregar detalhes do aluno:', err)
            } finally {
                setIsLoading(false);
            }
        }

        if (idUser) handleOpenModal()
    }, [idUser])


    if (isLoading) {
        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                <div className="bg-white p-8 rounded-lg shadow-xl">
                    <p className="text-lg text-gray-700">Carregando detalhes do aluno...</p>
                </div>
            </div>
        )
    }

    return (
        <>
            {isModalOpen && modalData && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    <div className="bg-white p-7 rounded-lg w-[650px] relative shadow-2xl">

                        <button
                            onClick={onClose}
                            className="absolute top-3 right-3 text-gray-500 text-2xl bg-transparent border-none hover:text-red-500 hover:scale-110 transition focus:outline-none"
                            title="Fechar"
                        >
                            <FaTimes className="w-5 h-5" />
                        </button>

                        <h2 className="text-2xl font-extrabold mb-5 text-gray-800 border-b pb-2">
                            Detalhes do Aluno: <span className="text-blue-600">{modalData.aluno.nome}</span>
                        </h2>

                        <h3 className="text-lg font-semibold text-gray-700 mb-3">Informações Pessoais</h3>
                        <div className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <p><strong>CPF:</strong> <span className="text-gray-700">{modalData.aluno.cpf}</span></p>
                            <p><strong>CNH Categoria:</strong> <span className="text-gray-700">{modalData.aluno.categoriaCnh}</span></p>

                            <p><strong>Telefone:</strong> <span className="text-gray-700">{modalData.aluno.telefone}</span></p>
                            <p><strong>Número CNH:</strong> <span className="text-gray-700">{modalData.aluno.numeroCNH}</span></p>

                            <p><strong>Email:</strong> <span className="text-gray-700">{modalData.aluno.email}</span></p>
                            <p><strong>Status:</strong> <span className={`font-bold ${modalData.aluno.status === 'ativo' ? 'text-green-600' : 'text-red-600'}`}>{modalData.aluno.status}</span></p>

                            <p><strong>Pendencia:</strong> <span className={'font-bold '}>{modalData.aluno.possuiPendencia === true ? 'Sim' : 'Não'}</span></p>

                            <p className="col-span-2 mt-2"><strong>Endereço:</strong> <span className="text-gray-700">{modalData.aluno.endereco}</span></p>

                        </div>


                        <h3 className="mt-6 font-semibold text-lg text-gray-700 border-b pb-1">Histórico de Aulas</h3>
                        {modalData.aulas.lista.length > 0 ? (
                            <div className="mt-3">
                                <p className="text-sm text-gray-700 mb-3 p-2 bg-blue-50 rounded">
                                    Total de aulas: <span className="font-bold text-blue-600">{modalData.aulas.totalAulas}</span>{ } |
                                    Aulas concluídas: <span className="font-bold text-green-600">{modalData.aulas.aulasConcluidas}</span>
                                </p>
                                <ul className="list-disc ml-5 text-sm text-gray-700 max-h-40 overflow-y-auto pr-3">
                                    {modalData.aulas.lista.map((a: any) => (
                                        <li key={a.id} className="mb-1">
                                            <span className="font-semibold">{new Date(a.data).toLocaleDateString('pt-BR')}</span> —
                                            <span className={`ml-1 font-medium ${a.status === 'agendada' ? 'text-blue-600' : a.status === 'concluida' ? 'text-green-600' : 'text-red-600'}`}>
                                                {a.status.toUpperCase()}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ) : (
                            <p className="text-gray-500 italic mt-2 p-2 bg-gray-100 rounded">
                                🛈 Nenhum aula registrado para este aluno.
                            </p>
                        )}


                        <h3 className="mt-6 font-semibold text-lg text-gray-700 border-b pb-1">Histórico de Pagamentos</h3>

                        {modalData.pagamentos.length > 0 ? (
                            <ul className="mt-4 space-y-4 max-h-48 overflow-y-auto pr-3">
                                {modalData.pagamentos.map((p: any) => (
                                    <li
                                        key={p.id}
                                        className="border border-gray-300 rounded-lg p-4 bg-white shadow-sm"
                                    >
                                        <div className="flex justify-between items-center pb-2 border-b mb-2">
                                            <span className="text-sm font-semibold text-gray-500 uppercase">
                                                {p.tipoPagamento.toUpperCase()}
                                            </span>
                                            <span className="text-md font-bold">
                                                Status: <span
                                                    className={`
                                                        ${p.status === 'quitado' ? 'text-green-600' : p.status === 'parcial' ? 'text-yellow-600' : 'text-red-600'}
                                                    `}
                                                >
                                                    {p.status.toUpperCase()}
                                                </span>
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-3 gap-y-2 text-sm text-gray-700">
                                            <div><strong>Valor Total:</strong> R$ {p.valorTotal.toFixed(2)}</div>
                                            <div><strong>Vencimento:</strong> {p.dataVencimento ? new Date(p.dataVencimento).toLocaleDateString('pt-BR') : 'N/A'}</div>
                                            <div className="font-semibold"><strong>Valor Pago:</strong> R$ {p.valorPago.toFixed(2)}</div>
                                            <div><strong>Data Pagamento:</strong> {p.dataValorPago ? new Date(p.dataValorPago).toLocaleDateString('pt-BR') : 'N/A'}</div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-gray-500 italic mt-2 p-2 bg-gray-100 rounded">
                                🛈 Nenhum pagamento registrado para este aluno.
                            </p>
                        )}

                        <div className="text-right mt-6 pt-3 border-t">
                            <GerarPdfInfoAluno modalData={modalData} />
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}