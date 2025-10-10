export type TAula = {
  id: string
  data: string
  hora: string
  status: string
  paga: boolean
  aluno: { nome: string; categoriaCnh: string; telefone: string }
}