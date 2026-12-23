const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function formatDate(value) {
    if (!value) {
        return '';
    }

    const [year, Month, day] = value.split('-');
    const monthName = monthNames[Number(Month) - 1];

    return `${day} ${monthName} ${year}`;
}
