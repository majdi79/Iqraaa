export function getBahrainTime(date: Date = new Date()): Date {
  const str = date.toLocaleString('en-US', { timeZone: 'Asia/Bahrain' });
  return new Date(str);
}

export function getBahrainDateString(date: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Bahrain',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const parts = formatter.formatToParts(date);
  const year = parts.find((p) => p.type === 'year')?.value;
  const month = parts.find((p) => p.type === 'month')?.value;
  const day = parts.find((p) => p.type === 'day')?.value;
  return `${year}-${month}-${day}`;
}

export function formatDateToBahrain(dateString: string): string {
    const d = new Date(dateString);
    return getBahrainDateString(d);
}
