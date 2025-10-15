import type { TAulaStatus, TCategoriaCNH } from "./types";

export interface IAluno {
  nome: string;
  categoriaCnh: TCategoriaCNH;
  telefone: string;
  cpf: string
}

export interface IAula {
  id: string;
  alunoId: string;
  data: string;
  hora: string;
  duracao: number;
  status: TAulaStatus;
  paga: boolean;
  observacoes: string;
  createdAt: string;
  updatedAt: string;
  aluno: IAluno;
}

export interface IAlunos {
  id: string;
  nome: string;
  cpf: string;
  categoriaCnh: string;
  telefone: string;
  email?: string;
  status: string;
  possuiPendencia: boolean;
  aulasConcluidas: number;
  totalAulas: number;
}

export interface SelectedAlunoForMsg {
  id: string
  nome: string
  telefone: string
}
