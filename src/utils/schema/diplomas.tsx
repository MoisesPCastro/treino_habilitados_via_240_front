import z from "zod";

export const diplomaSchema = z.object({
    nomeAluno: z.string().trim().min(1, 'O nome do aluno é obrigatório.'),
    curso: z.string().trim().min(1, 'O nome do curso é obrigatório.'),
    dataConclusao: z.string().min(1, 'A data de conclusão é obrigatória.'),
    cargaHoraria: z.preprocess(
        (val) => (val === '' || val === undefined ? 0 : Number(val)),
        z.number().int().min(1, 'A carga horária deve ser no mínimo 1 hora.')
    ),
    nomeDiretor: z.string().trim().min(1, 'O nome do Diretor é obrigatório.'),
    logoUrl: z.string().url('Deve ser uma URL válida para o logo.').or(z.literal(''))
        .optional(),

    textoHonra: z.string().optional(),
});

export type FormFieldsDiploma = z.infer<typeof diplomaSchema>;