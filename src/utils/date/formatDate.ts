/**
 * Função utilitária para formatar a data de ISO (YYYY-MM-DD...) para DD/MM/YYYY.
 * @param isoDateString Data no formato ISO 8601
 * @returns Data formatada (DD/MM/YYYY)
 */
export const formatarData = (isoDateString: string): string => {
    try {
        const date = new Date(isoDateString);

        const dia = String(date.getDate()).padStart(2, '0');
        const mes = String(date.getMonth() + 1).padStart(2, '0');
        const ano = date.getFullYear();
        return `${dia}/${mes}/${ano}`;
    } catch (e) {
        console.error("Erro ao formatar data:", isoDateString, e);
        return 'Data Inválida';
    }
}