import jsPDF from 'jspdf'
import { Button } from '../Button'
import type { TPropsInfoAluno } from '../../utils/types'

export const GerarPdfInfoAluno = ({ modalData }: TPropsInfoAluno) => {
  const handleGeneratePdf = () => {
    const doc = new jsPDF()
    let y = 15
    const lineSpacing = 7
    const leftMargin = 15
    const col2 = 105

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(22)
    doc.text(`Detalhes do Aluno: ${modalData.aluno.nome || '—'}`, leftMargin, y)
    y += 14


    doc.setFont('helvetica', 'bold')
    doc.setFontSize(14)
    doc.text('1. Informações Pessoais', leftMargin, y)
    y += 8

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(11)

    doc.text(`CPF: ${modalData.aluno.cpf || '—'}`, leftMargin, y)
    doc.text(`Telefone: ${modalData.aluno.telefone || '—'}`, leftMargin, y + lineSpacing)
    doc.text(`Email: ${modalData.aluno.email || '—'}`, leftMargin, y + lineSpacing * 2)
    
    doc.text(`CNH Categoria: ${modalData.aluno.categoriaCnh || '—'}`, col2, y)
    doc.text(`Nº CNH: ${modalData.aluno.numeroCNH || '—'}`, col2, y + lineSpacing)
    
    const statusText = `Status: ${modalData.aluno.status || '—'}`
    const statusColor = modalData.aluno.status === 'ativo' ? [0, 150, 0] : [200, 0, 0]
    doc.setTextColor(statusColor[0], statusColor[1], statusColor[2])
    doc.setFont('helvetica', 'bold')
    doc.text(statusText, col2, y + lineSpacing * 2)
    doc.setTextColor(0, 0, 0)

    y += lineSpacing * 3.5

    doc.setFont('helvetica', 'normal')
    doc.text(`Endereço: ${modalData.aluno.endereco || '—'}`, leftMargin, y)
    y += 12


    doc.setFont('helvetica', 'bold')
    doc.setFontSize(14)
    doc.text('2. Histórico de Aulas', leftMargin, y)
    y += 8
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(11)

    if (modalData.aulas?.lista?.length) {
        doc.setFont('helvetica', 'bold')
        doc.text(`Total de aulas: ${modalData.aulas.totalAulas || 0}`, leftMargin, y)
        doc.text(`Aulas concluídas: ${modalData.aulas.aulasConcluidas || 0}`, col2, y)
        doc.setFont('helvetica', 'normal')
        y += 8
        
        modalData.aulas.lista.forEach((a) => {
            const aulaStatus = a.status.toUpperCase()
            doc.text(`${new Date(a.data).toLocaleDateString('pt-BR')}`, leftMargin, y)
            
            let aulaColor = [0, 0, 0]; 
            if (a.status === 'agendada') aulaColor = [0, 0, 200]
            else if (a.status === 'concluida') aulaColor = [0, 150, 0]
            else if (a.status === 'cancelada') aulaColor = [150, 150, 150]
            
            doc.setTextColor(aulaColor[0], aulaColor[1], aulaColor[2])
            doc.text(`Status: ${aulaStatus}`, col2, y)
            doc.setTextColor(0, 0, 0)
            
            y += lineSpacing
            if (y > doc.internal.pageSize.getHeight() - 20) {
                doc.addPage()
                y = 15
            }
        })
    } else {
        doc.text('Nenhuma aula registrada.', leftMargin, y)
        y += lineSpacing
    }

    y += 12


    doc.setFont('helvetica', 'bold')
    doc.setFontSize(14)
    doc.text('3. Histórico de Pagamentos', leftMargin, y)
    y += 8
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(11)

    if (modalData.pagamentos?.length) {
      modalData.pagamentos.forEach((p, i) => {
        doc.setFont('helvetica', 'bold')
        doc.text(`Registro de Pagamento #${i + 1} (${p.tipoPagamento})`, leftMargin, y)
        doc.line(leftMargin, y + 1, doc.internal.pageSize.getWidth() - leftMargin, y + 1)
        y += 7

        doc.setFont('helvetica', 'normal')

        const col3_1 = leftMargin
        const col3_2 = leftMargin + 60
        const col3_3 = leftMargin + 130

        doc.text(`Valor Total: R$ ${p.valorTotal.toFixed(2)}`, col3_1, y)
        doc.text(`Valor Pago: R$ ${p.valorPago.toFixed(2)}`, col3_2, y)
        doc.text(`Vencimento: ${p.dataVencimento ? new Date(p.dataVencimento).toLocaleDateString('pt-BR') : '—'}`, col3_3, y)
        y += lineSpacing

        doc.text(`Data Pagamento: ${p.dataValorPago ? new Date(p.dataValorPago).toLocaleDateString('pt-BR') : '—'}`, col3_1, y)

        let statusColor = [0, 0, 0]
        if (p.status === 'quitado') statusColor = [0, 150, 0]
        else if (p.status === 'parcial') statusColor = [255, 165, 0]
        else statusColor = [200, 0, 0]

        doc.setTextColor(statusColor[0], statusColor[1], statusColor[2])
        doc.setFont('helvetica', 'bold')
        doc.text(`Status: ${p.status.toUpperCase()}`, col3_3, y)
        doc.setTextColor(0, 0, 0)
        doc.setFont('helvetica', 'normal')
        y += 10
        
        if (y > doc.internal.pageSize.getHeight() - 20) {
          doc.addPage()
          y = 15
        }
      })
    } else {
      doc.text('Nenhum pagamento foi registrado para este aluno.', leftMargin, y)
    }

    doc.save(`${modalData.aluno.nome}-detalhes.pdf`)
  }

  return (
    <Button
      onClick={handleGeneratePdf}
      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow-lg"
    >
      Baixar PDF
    </Button>
  )
}