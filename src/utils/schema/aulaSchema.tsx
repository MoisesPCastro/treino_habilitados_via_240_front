import z from "zod";

export const aulaSchema = z.object({
    alunoId: z
        .string()
        .trim()
        .min(1, 'Nome do aluno é obrigatório!'),

    hora: z
        .string()
        .trim()
        .regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Formato de hora inválido (HH:MM)')
        .min(1, 'Hora da aula é obrigatória!'),

    duracao: z.preprocess(
        (val) => (val === '' || val === undefined ? 50 : Number(val)),
        z
            .number()
            .min(50, 'A duração mínima da aula é de 50 minutos.')
            .max(600, 'A duração máxima é de 600 minutos.')
    ),

    status: z
        .enum(['agendada', 'concluida', 'cancelada'], {
            required_error: 'Status é obrigatório!',
        }),

    paga: z.boolean().default(false),

    observacoes: z
        .string()
        .max(255, 'Observação muito longa')
        .optional(),
});


export type FormFields = z.infer<typeof aulaSchema>;