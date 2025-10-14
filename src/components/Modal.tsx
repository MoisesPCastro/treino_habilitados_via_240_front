import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import { Button } from './Button'
import { GerarPdfInfoAluno } from './pdf/infoAlunoPdf'

type TPropsAlunosModal = {
    idUser: string
    onClose: () => void
}


export default function ModalAlunos({ idUser, onClose }: TPropsAlunosModal) {
    const [modalData, setModalData] = useState<any | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)

    useEffect(() => {
        async function handleOpenModal() {
            try {
                const { data } = await api.get(`/alunos/${idUser}/detalhes`)
                setModalData(data)
                setIsModalOpen(true)
            } catch (err) {
                console.error('Erro ao carregar detalhes do aluno:', err)
            }
        }

        if (idUser) handleOpenModal()
    }, [idUser])


    return (
        <>

            {isModalOpen && modalData && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white p-6 rounded-lg w-[600px] relative shadow-xl">
                        <Button
                            onClick={onClose}
                            className="absolute top-2 right-3 text-black text-xl font-bold bg-transparent border-none hover:text-secondary transition-colors focus:outline-none"
                        >
                            ✖
                        </Button>

                        <h2 className="text-xl font-bold mb-4">{modalData.aluno.nome}</h2>
                        <p><strong>CPF:</strong> {modalData.aluno.cpf}</p>
                        <p><strong>Telefone:</strong> {modalData.aluno.telefone}</p>
                        <p><strong>Email:</strong> {modalData.aluno.email}</p>
                        <p><strong>Numero CNH:</strong> {modalData.aluno.numeroCNH}</p>
                        <p><strong>CNH:</strong> {modalData.aluno.categoriaCnh}</p>
                        <p><strong>Status:</strong> {modalData.aluno.status}</p>
                        <p><strong>Endereço:</strong> {modalData.aluno.endereco}</p>


                        <h3 className="mt-4 font-semibold">Aulas</h3>
                        {modalData.aulas.lista.length > 0 ? (
                            <>
                                <p className="text-sm text-gray-700 mb-3">
                                    Total de aulas: <span className="font-bold text-blue-600">{modalData.aulas.totalAulas}</span>{ } |
                                    Aulas concluídas: <span className="font-bold text-green-600">{modalData.aulas.aulasConcluidas}</span>
                                </p>
                                <ul className="list-disc ml-5">
                                    {modalData.aulas.lista.map((a: any) => (
                                        <li key={a.id}>
                                            {new Date(a.data).toLocaleDateString('pt-BR')} — {a.status}
                                        </li>
                                    ))}
                                </ul>
                            </>
                        ) : (
                            <p className="text-gray-500 italic mt-2">
                                🛈 Nenhum aula registrado para este aluno.
                            </p>
                        )}

                        <h3 className="mt-4 font-semibold text-lg">Pagamentos</h3>

                        {modalData.pagamentos.length > 0 ? (
                            <ul className="mt-2 space-y-2">
                                {modalData.pagamentos.map((p: any) => (
                                    <li
                                        key={p.id}
                                        className="border border-gray-200 rounded-md p-3 bg-gray-50 shadow-sm "
                                    >
                                        <div className="flex justify-between text-sm text-gray-700 ">
                                            <span>
                                                <strong>Valor Pago:</strong> R$ {p.valorPago.toFixed(2)}
                                            </span>
                                            <span>
                                                <strong>Valor Total:</strong> R$ {p.valorTotal.toFixed(2)}
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-sm text-gray-700 ">
                                            <span>
                                                <strong>Tipo Pagamento:</strong> {p.tipoPagamento}
                                            </span>
                                            <span>
                                                <strong>Vencimento:</strong>{' '}
                                                {p.dataVencimento
                                                    ? new Date(p.dataVencimento).toLocaleDateString('pt-BR')
                                                    : 'Não informado'}
                                            </span>

                                        </div>
                                        <div className="flex justify-between text-sm text-gray-700 mt-1">
                                            <span>
                                                <strong>Data Pagamento:</strong>{' '}
                                                {p.dataVencimento
                                                    ? new Date(p.dataValorPago).toLocaleDateString('pt-BR')
                                                    : 'Não informado'}
                                            </span>
                                            <span>
                                                <strong>Status:</strong>{' '}
                                                <span
                                                    className={`font-semibold ${p.status === 'quitado'
                                                        ? 'text-green-600'
                                                        : p.status === 'parcial'
                                                            ? 'text-yellow-600'
                                                            : 'text-red-600'
                                                        }`}
                                                >
                                                    {p.status}
                                                </span>
                                            </span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-gray-500 italic mt-2">
                                🛈 Nenhum pagamento registrado para este aluno.
                            </p>
                        )}
                        <div className="text-right mt-6">
                            <GerarPdfInfoAluno modalData={modalData} />
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
