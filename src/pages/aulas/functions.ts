import { z } from 'zod';

export const aulaSchema = z.object({
    alunoId: z.string().min(1, 'Nome do aluno é obrigatório!'),
    data: z.string().min(1, 'Data é um campo obrigatorio'), // formato YYYY-MM-DD
    hora: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, "Formato de hora inválido (HH:MM)"),
    duracao: z.preprocess(
        (val) => (val === "" ? undefined : val),
        z.number().int().optional().default(50)
    ),
    status: z.enum(['agendada', 'concluida', 'cancelada']),
    paga: z.boolean(),
    observacoes: z.string().optional(),
}).refine(data => data.duracao >= 50, { // Refinando para garantir duração mínima de 50 min
    message: "A duração mínima da aula é de 50 minutos.",
    path: ['duracao'],
});
