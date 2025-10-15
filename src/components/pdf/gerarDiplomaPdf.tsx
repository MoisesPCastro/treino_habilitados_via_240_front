import jsPDF from 'jspdf';

interface FormFieldsDiplomaPdf { 
    nomeAluno: string;
    curso: string;
    dataConclusao: string;
    cargaHoraria: number;
    nomeDiretor: string;
    textoHonra: string; 
    logoUrl?: string;
}

const AUTOESCOLA_DADOS = {
    nome: 'Treinamentos para Habilitados via 240',
    cnpj: 'XX.XXX.XXX/0001-XX',
    endereco: 'Av. Risoleta Neves, 174 Novo Arão Reis',
    instrutor: 'Afonso Pena',
};

export const gerarDiplomaPdf = (
    formValues: FormFieldsDiplomaPdf, 
    logoPrincipal: string
) => {
    const doc = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
    });

    const width = 297;
    let y = 30;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.text(`${AUTOESCOLA_DADOS.nome} - CNPJ: ${AUTOESCOLA_DADOS.cnpj}`, width / 2, y - 18, { align: 'center' });
    doc.text(AUTOESCOLA_DADOS.endereco, width / 2, y - 13, { align: 'center' });


    doc.addImage(logoPrincipal, 'PNG', 20, 15, 30, 30); 
    
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(28);
    doc.text('CERTIFICADO DE CONCLUSÃO', width / 2, y, { align: 'center' });
    y += 20;

    y += 10; 

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(14);
    
    const textoParaDividir = formValues.textoHonra ?? ''; 
    const corpoTexto = doc.splitTextToSize(textoParaDividir, 220); 
    
    doc.text(corpoTexto, width / 2, y, { align: 'center' });
    y += (corpoTexto.length * 7) + 10;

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
    const detalhes = `Com carga horária de ${formValues.cargaHoraria || 0} horas, concluído em ${dataFormatada}.`; 
    doc.text(detalhes, width / 2, y, { align: 'center' });
    
    y += 20; 
    const signatureY = y; 

    const lineLength = 50; 
    const middle = width / 2;
    
    const xDiretor = middle - 85; 
    const xInstrutor = middle - (lineLength / 2);
    const xAluno = middle + 35; 

    doc.line(xDiretor, signatureY, xDiretor + lineLength, signatureY);
    doc.setFontSize(10);
    doc.text(formValues.nomeDiretor, xDiretor + lineLength / 2, signatureY + 5, { align: 'center' });
    doc.text('DIRETOR(A)', xDiretor + lineLength / 2, signatureY + 10, { align: 'center' });

    doc.line(xInstrutor, signatureY, xInstrutor + lineLength, signatureY);
    doc.text(AUTOESCOLA_DADOS.instrutor, xInstrutor + lineLength / 2, signatureY + 5, { align: 'center' });
    doc.text('INSTRUTOR RESPONSÁVEL', xInstrutor + lineLength / 2, signatureY + 10, { align: 'center' });


    doc.line(xAluno, signatureY, xAluno + lineLength, signatureY);
    doc.text(formValues.nomeAluno, xAluno + lineLength / 2, signatureY + 5, { align: 'center' });
    doc.text('ALUNO(A)', xAluno + lineLength / 2, signatureY + 10, { align: 'center' });

    doc.save(`Diploma-${formValues.nomeAluno}.pdf`);
}