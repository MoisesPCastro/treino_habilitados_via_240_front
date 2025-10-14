import jsPDF from 'jspdf'
import { Button } from '../Button'
import type { TPropsInfoAluno } from '../../utils/types'

export const GerarPdfInfoAluno = ({ modalData }: TPropsInfoAluno) => {
  const handleGeneratePdf = () => {
    const doc = new jsPDF()
    let y = 15
    const lineSpacing = 7

    // Título principal
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(18)
    doc.text('Relatório de Aluno', 10, y)
    y += 10

    // Nome do aluno
    doc.setFontSize(14)
    doc.text(modalData.aluno.nome || '—', 10, y)
    y += 10

    // Informações gerais
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(12)
    doc.text(`Telefone: ${modalData.aluno.telefone || '—'}`, 10, y); y += lineSpacing
    doc.text(`CPF: ${modalData.aluno.cpf || '—'}`, 10, y); y += lineSpacing
    doc.text(`Email: ${modalData.aluno.email || '—'}`, 10, y); y += lineSpacing
    doc.text(`Nº CNH: ${modalData.aluno.numeroCNH || '—'}`, 10, y); y += lineSpacing
    doc.text(`CNH Categoria: ${modalData.aluno.categoriaCnh || '—'}`, 10, y); y += lineSpacing
    doc.text(`Status: ${modalData.aluno.status || '—'}`, 10, y); y += lineSpacing
    doc.text(`Endereço: ${modalData.aluno.endereco || '—'}`, 10, y); y += 14

    // Seção de Aulas
    doc.setFont('helvetica', 'bold')
    doc.text('Aulas', 10, y)
    y += 8
    doc.setFont('helvetica', 'normal')

    if (modalData.aulas?.lista?.length) {
      doc.text(
        `Total de aulas: ${modalData.aulas.totalAulas || 0}`,
        10,
        y
      )
      y += lineSpacing
      doc.text(
        `Aulas concluídas: ${modalData.aulas.aulasConcluidas || 0}`,
        10,
        y
      )
      y += 10

      modalData.aulas.lista.forEach((a) => {
        doc.text(
          `${new Date(a.data).toLocaleDateString('pt-BR')} — ${a.status}`,
          10,
          y
        )
        y += lineSpacing
        if (y > doc.internal.pageSize.getHeight() - 20) {
          doc.addPage()
          y = 15
        }
      })
    } else {
      doc.text('Nenhuma aula registrada.', 10, y)
      y += lineSpacing
    }

    y += 10

    // Seção de Pagamentos
    doc.setFont('helvetica', 'bold')
    doc.text('Pagamentos', 10, y)
    y += 8
    doc.setFont('helvetica', 'normal')

    if (modalData.pagamentos?.length) {
      modalData.pagamentos.forEach((p, i) => {
        doc.setFont('helvetica', 'bold')
        doc.text(`Registro de pagamento #${i + 1}`, 10, y)
        y += 7

        doc.setFont('helvetica', 'normal')
        doc.text(
          `Data de vencimento: ${p.dataVencimento
            ? new Date(p.dataVencimento).toLocaleDateString('pt-BR')
            : '—'}`,
          10,
          y
        )
        y += 7

        doc.text(`Valor pago: R$ ${p.valorPago.toFixed(2)}`, 10, y)
        y += 7

        doc.text(`Valor total: R$ ${p.valorTotal.toFixed(2)}`, 10, y)
        y += 7

        doc.setTextColor(0, 102, 204)
        doc.text(`Status: ${p.status.toUpperCase()}`, 10, y)
        doc.setTextColor(0, 0, 0)
        y += 10

        if (y > doc.internal.pageSize.getHeight() - 20) {
          doc.addPage()
          y = 15
        }
      })
    } else {
      doc.text('Nenhum pagamento foi registrado para este aluno.', 10, y)
    }

    doc.save(`${modalData.aluno.nome}-detalhes.pdf`)
  }

  return (
    <Button
      onClick={handleGeneratePdf}
      className="bg-secondary hover:bg-blue-700 text-white px-4 py-2 rounded"
    >
      Baixar PDF
    </Button>
  )
}
