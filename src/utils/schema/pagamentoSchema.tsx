import z from "zod"

export const pagamentoSchema = z.object({
  alunoId: z.string().min(1, 'Aluno é obrigatório'),
  valorTotal: z.coerce.number().min(1, 'O valor total deve ser maior que zero'),
  valorPago: z.coerce.number().min(0, 'O valor pago não pode ser negativo'),
  dataVencimento: z.string().min(1, 'A data de vencimento é obrigatória'),
  dataValorPago: z.string().optional(),
  tipoPagamento: z
    .array(z.enum(['Credito', 'Debito', 'Pix', 'Avista']))
    .min(1, 'Selecione pelo menos um tipo de pagamento'),
  status: z.enum(['pendente', 'parcial', 'quitado'], {
    required_error: 'O status é obrigatório',
  }),
})

export type FormFields = z.infer<typeof pagamentoSchema>