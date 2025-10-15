export type TAulaStatus = 'concluida' | 'agendada' | 'cancelada';
export type TFormaPagamentos = 'Credito'|'Debito'|'Pix'|'Avista';
export type TCategoriaCNH = 'B' | 'D';

export type TAula = {
  data: string
  status: string
}

export type TPagamentos = {
  valorPago: number
  valorTotal: number
  status: string
  tipoPagamento: TFormaPagamentos,
  dataVencimento?: string
  dataValorPago: string
}

export type TAluno = {
  nome: string
  cpf: string
  endereco: string
  telefone?: string
  categoriaCnh?: string
  status?: string
  email?: string
  numeroCNH?: string
  possuiPendencia?: boolean
}

export type TAulasInfo = {
  lista: TAula[]
  totalAulas: number
  aulasConcluidas: number
}

export type TPropsInfoAluno = {
  modalData: {
    aluno: TAluno
    aulas: TAulasInfo
    pagamentos: TPagamentos[]
  }
}


export type TypeStatus = 'pendente' | 'parcial' | 'quitado';
