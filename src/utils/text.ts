// bỏ dấu tiếng Việt + chữ thường: "Kinh tế" -> "kinh te", "Đầu tư" -> "dau tu"
export const normalizeText = (text: string): string =>
{
    return text
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/đ/g, 'd')
}
