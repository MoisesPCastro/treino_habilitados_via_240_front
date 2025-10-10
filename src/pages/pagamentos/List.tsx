import { useEffect, useState } from 'react'
import { api } from '../../lib/api'

type Pagamento = {
  id: string
  alunoId: string
  valorTotal: number
  valorPago: number
  dataVencimento: string
  status: string
  aluno?: { nome: string }
}

export default function Pagamentos() {
  const [pagamentos, setPagamentos] = useState<Pagamento[]>([])

  useEffect(() => {
    api.get('/pagamentos').then(res => setPagamentos(res.data))
  }, [])

  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">Pagamentos</h1>

      <table className="w-full text-left border-collapse border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="border border-gray-300 px-2 py-1">Aluno</th>
            <th className="border border-gray-300 px-2 py-1">Valor Total</th>
            <th className="border border-gray-300 px-2 py-1">Pago</th>
            <th className="border border-gray-300 px-2 py-1">Vencimento</th>
            <th className="border border-gray-300 px-2 py-1">Status</th>
          </tr>
        </thead>
        <tbody>
          {pagamentos.map(p => (
            <tr key={p.id}>
              <td className="border border-gray-300 px-2 py-1">
                {p.aluno?.nome || p.alunoId}
              </td>
              <td className="border border-gray-300 px-2 py-1">
                R$ {p.valorTotal.toFixed(2)}
              </td>
              <td className="border border-gray-300 px-2 py-1">
                R$ {p.valorPago.toFixed(2)}
              </td>
              <td className="border border-gray-300 px-2 py-1">
                {new Date(p.dataVencimento).toLocaleDateString('pt-BR')}
              </td>
              <td className="border border-gray-300 px-2 py-1">
                {p.status === 'quitado' ? '✅ Quitado' : p.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
