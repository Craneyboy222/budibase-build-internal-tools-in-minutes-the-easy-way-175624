import { format, parseISO } from 'date-fns';

export function formatDate(date: Date | string, formatStr: string = 'yyyy-MM-dd HH:mm:ss'): string {
  return format(typeof date === 'string' ? parseISO(date) : date, formatStr);
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function isWeekend(date: Date): boolean {
  const day = date.getDay();
  return day === 0 || day === 6;
}
