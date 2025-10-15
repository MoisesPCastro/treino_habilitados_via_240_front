import { z } from 'zod'

export const alunoSchema = z.object({
  nome: z.string().trim().min(1, 'Nome é obrigatório'),
  cpf: z
    .string()
    .trim()
    .min(11, 'CPF deve conter 11 dígitos')
    .max(11, 'CPF deve conter 11 dígitos'),
  endereco: z.string().trim().min(1, 'Endereço é obrigatório'),
  numeroCarteiraHabilitacao: z.string().trim().optional().or(z.literal('')),
  categoriaCnh: z.string().trim().min(1, 'Categoria CNH é obrigatória'),
  telefone: z.string().trim()
    .min(1, 'Telefone é obrigatório')
    .transform(val => val.replace(/\D/g, ''))
    .pipe(
      z.string().length(11, 'O telefone deve ter exatamente 11 dígitos (DDD + 9 dígitos).')
    ),
  email: z
    .union([z.string().email('E-mail inválido'), z.literal('')])
    .optional()
    .transform(val => (val === '' ? undefined : val)),

  totalAulas: z.coerce
    .number()
    .min(1, 'Deve ter pelo menos 1 aula')
    .max(100, 'Máximo de 100 aulas'),
  aulasConcluidas: z.coerce
    .number()
    .min(0, 'Não pode ser negativo'),

  possuiPendencia: z.boolean().optional().default(false),
  status: z.enum(['ativo', 'inativo']).default('ativo'),
})


export type FormFieldsAluno = z.infer<typeof alunoSchema>